"""Prepare review atlases from the registered adult airborne source poses.

These are temporal in-betweens, not independently painted source poses.
Run for one character/family at a time and inspect the contact sheet before use.
"""

import argparse
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
BG = np.array([35, 51, 69], dtype=np.float32)
SOURCE_W, SOURCE_H = 360, 300
CELL_W, CELL_H = 250, 178
MODEL_W, MODEL_H = 256, 192


def tensor(frame: Image.Image, mask: bool) -> np.ndarray:
    rgba = np.asarray(frame, dtype=np.float32)
    alpha = rgba[:, :, 3:4] / 255
    rgb = np.repeat(alpha, 3, axis=2) if mask else rgba[:, :, :3] / 255 * alpha + BG / 255 * (1 - alpha)
    return rgb.transpose(2, 0, 1)[None]


def interpolate(model: ort.InferenceSession, first: Image.Image, second: Image.Image, fraction: float) -> Image.Image:
    def padded(frame: Image.Image) -> Image.Image:
        canvas = Image.new('RGBA', (MODEL_W, MODEL_H))
        canvas.alpha_composite(frame, (3, 7))
        return canvas

    first, second = padded(first), padded(second)
    data = {'img0': tensor(first, False), 'img1': tensor(second, False),
            'timestep': np.array([fraction], dtype=np.float32)}
    color = model.run(None, data)[0]
    data['img0'], data['img1'] = tensor(first, True), tensor(second, True)
    mask = model.run(None, data)[0]
    rgb = np.clip(color[0].transpose(1, 2, 0), 0, 1)
    alpha = np.clip(mask[0].transpose(1, 2, 0).mean(axis=2, keepdims=True), 0, 1)
    unmatte = np.where(alpha > 0.02, (rgb - BG / 255 * (1 - alpha)) / np.maximum(alpha, 0.02), 0)
    return Image.fromarray((np.concatenate([np.clip(unmatte, 0, 1), alpha], axis=2) * 255).astype(np.uint8), 'RGBA').crop((3, 7, 253, 185))


def make_keys(character: str, family: str) -> list[Image.Image]:
    source = Image.open(ROOT / 'art-source/characters' / character / 'source-256.png').convert('RGBA')
    start = {'launch': 112, 'rise': 128, 'apex': 160, 'fall': 176,
             'ground-land': 240 if character != 'earl-grey' else 246}[family]
    count = 16 if family in ('launch', 'apex') or character == 'earl-grey' and family == 'rise' else 32
    if family == 'ground-land':
        # Use the crouch-to-stand segment only. Later source cells turn or
        # crouch again and would look like a second landing at ground level.
        count = 10 if character == 'earl-grey' else 8
    if character == 'earl-grey' and family == 'fall':
        # The horizontal first seven fall poses snap after his nose-down apex.
        start, count = 183, 25
    if family == 'rise':
        # Each source master includes a later alternate/tuck section. The
        # launch-to-apex path is the extension before that section resets.
        start, count = {
            'earl-grey': (132, 12),
            'betty-davis': (129, 16),
            'gracie-bell': (137, 8),
        }[character]
    cutouts = []
    for index in range(start, start + count):
        cell = source.crop((index % 16 * SOURCE_W, index // 16 * SOURCE_H,
                            (index % 16 + 1) * SOURCE_W, (index // 16 + 1) * SOURCE_H))
        bounds = cell.getchannel('A').point(lambda a: 255 if a >= 16 else 0).getbbox()
        if not bounds:
            raise ValueError(f'{character} {family} source frame {index} is blank')
        cutouts.append(cell.crop(bounds))
    scale = min(230 / max(image.width for image in cutouts),
                (150 if family == 'ground-land' else 125) / max(image.height for image in cutouts))
    keys = []
    for cutout in cutouts:
        size = (round(cutout.width * scale), round(cutout.height * scale))
        resized = cutout.resize(size, Image.Resampling.LANCZOS)
        frame = Image.new('RGBA', (CELL_W, CELL_H))
        frame.alpha_composite(resized, ((CELL_W - size[0]) // 2,
                                        162 - size[1] if family == 'ground-land'
                                        else round(112.5 - size[1] / 2)))
        keys.append(frame)
    return keys


def run(character: str, family: str) -> None:
    model = ort.InferenceSession(str(ROOT / 'review/rife49.onnx'), providers=['CPUExecutionProvider'])
    keys = make_keys(character, family)
    launch_end = None
    if family == 'rise':
        launch_sheet = Image.open(ROOT / 'assets/characters' / character / 'launch-sixty-four.webp').convert('RGBA')
        launch_end = launch_sheet.crop((7 * CELL_W, 7 * CELL_H, 8 * CELL_W, 8 * CELL_H))
    frames = []
    for sample in range(64):
        if launch_end is not None and sample < 12:
            frames.append(launch_end if sample == 0 else interpolate(model, launch_end, keys[0], sample / 12))
            continue
        phase = (sample - 12 if launch_end is not None else sample) * (len(keys) - 1) / (51 if launch_end is not None else 63)
        first = min(len(keys) - 1, int(phase))
        fraction = phase - first
        frames.append(keys[first] if fraction < 0.001 or first == len(keys) - 1
                      else interpolate(model, keys[first], keys[first + 1], fraction))
        if sample % 16 == 15:
            print(f'{character} {family}: {sample + 1}/64', flush=True)
    atlas = Image.new('RGBA', (8 * CELL_W, 8 * CELL_H))
    preview = Image.new('RGB', (8 * 160, 8 * 132), tuple(BG.astype(int)))
    draw = ImageDraw.Draw(preview)
    for index, frame in enumerate(frames):
        atlas.alpha_composite(frame, (index % 8 * CELL_W, index // 8 * CELL_H))
        thumb = frame.resize((160, 114), Image.Resampling.LANCZOS)
        preview.paste(thumb, (index % 8 * 160, index // 8 * 132), thumb)
        draw.text((index % 8 * 160 + 4, index // 8 * 132 + 115), str(index), fill='white')
    target = ROOT / 'review' / f'{character}-{family}-64-prototype'
    atlas.save(target.with_suffix('.webp'), 'WEBP', quality=86, method=4)
    preview.save(target.with_suffix('.jpg'), quality=93)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('character', choices=('earl-grey', 'betty-davis', 'gracie-bell'))
    parser.add_argument('family', choices=('launch', 'rise', 'apex', 'fall', 'ground-land'))
    args = parser.parse_args()
    run(args.character, args.family)
