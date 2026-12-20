"""Build a review-only kitten air sequence from the playable key art.

The current source has four keys per airborne motion. Interpolation fills the
time between them; it does not invent independently drawn limb articulation.
Keep output in review/ until game-size and identity QA accept it.
"""

import argparse
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw
from scipy import ndimage


ROOT = Path(__file__).resolve().parents[1]
CELL_W, CELL_H = 250, 178
BG = np.array([35, 51, 69], dtype=np.float32)


def clean_key(image: Image.Image, index: int) -> Image.Image:
    # Match the runtime's expanded source crop and largest-silhouette rule.
    source_w = image.width / 4
    source_h = image.height / 4
    left = int(index % 4 * source_w + 4)
    top = max(0, int(index // 4 * source_h - 60))
    crop = image.crop((left, top, min(image.width, left + int(source_w + 52)),
                       min(image.height, top + int(source_h + 82))))
    pixels = np.array(crop)
    mask = pixels[:, :, 3] >= 80
    labels, count = ndimage.label(mask)
    if count == 0:
        raise ValueError(f'Blank kitten key {index}')
    sizes = np.bincount(labels.ravel())
    sizes[0] = 0
    keep = labels == np.argmax(sizes)
    pixels[:, :, 3] = np.where(keep, pixels[:, :, 3], 0)
    cut = Image.fromarray(pixels, 'RGBA')
    bounds = cut.getchannel('A').getbbox()
    if not bounds:
        raise ValueError(f'Blank kitten key {index} after cleanup')
    cut = cut.crop(bounds)
    scale = min(232 / cut.width, 152 / cut.height)
    cut = cut.resize((round(cut.width * scale), round(cut.height * scale)), Image.Resampling.LANCZOS)
    frame = Image.new('RGBA', (CELL_W, CELL_H))
    frame.alpha_composite(cut, ((CELL_W - cut.width) // 2, (CELL_H - cut.height) // 2))
    return frame


def tensor(frame: Image.Image, mask: bool) -> np.ndarray:
    rgba = np.asarray(frame, dtype=np.float32)
    alpha = rgba[:, :, 3:4] / 255
    rgb = np.repeat(alpha, 3, axis=2) if mask else rgba[:, :, :3] / 255 * alpha + BG / 255 * (1 - alpha)
    return rgb.transpose(2, 0, 1)[None]


def interpolate(model: ort.InferenceSession, first: Image.Image, second: Image.Image, fraction: float) -> Image.Image:
    def padded(frame: Image.Image) -> Image.Image:
        canvas = Image.new('RGBA', (256, 192))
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
    result = Image.fromarray((np.concatenate([np.clip(unmatte, 0, 1), alpha], axis=2) * 255).astype(np.uint8), 'RGBA')
    return result.crop((3, 7, 253, 185))


def run(character: str, family: str) -> None:
    image = Image.open(ROOT / 'assets/characters' / character / 'kitten-air-poses.webp').convert('RGBA')
    start = {'launch': 0, 'rise': 4, 'fall': 8}[family]
    keys = [clean_key(image, start + index) for index in range(4)]
    model = ort.InferenceSession(str(ROOT / 'review/rife49.onnx'), providers=['CPUExecutionProvider'])
    frames = []
    for sample in range(64):
        phase = sample * 3 / 63
        first = min(3, int(phase))
        fraction = phase - first
        frames.append(keys[first] if fraction < 0.001 or first == 3
                      else interpolate(model, keys[first], keys[first + 1], fraction))
        if sample % 16 == 15:
            print(f'{character} kitten {family}: {sample + 1}/64', flush=True)
    atlas = Image.new('RGBA', (8 * CELL_W, 8 * CELL_H))
    preview = Image.new('RGB', (8 * 160, 8 * 132), tuple(BG.astype(int)))
    draw = ImageDraw.Draw(preview)
    for index, frame in enumerate(frames):
        atlas.alpha_composite(frame, (index % 8 * CELL_W, index // 8 * CELL_H))
        thumb = frame.resize((160, 114), Image.Resampling.LANCZOS)
        preview.paste(thumb, (index % 8 * 160, index // 8 * 132), thumb)
        draw.text((index % 8 * 160 + 4, index // 8 * 132 + 115), str(index), fill='white')
    target = ROOT / 'review' / f'{character}-kitten-{family}-64-candidate'
    atlas.save(target.with_suffix('.webp'), 'WEBP', lossless=True, method=6)
    preview.save(target.with_suffix('.jpg'), quality=93)


def build_lift():
    """Compile 16 transition samples per kitten between the existing motion clips."""
    model = ort.InferenceSession(str(ROOT / 'review/rife49.onnx'), providers=['CPUExecutionProvider'])
    atlas = Image.new('RGBA', (8 * CELL_W, 8 * CELL_H))
    # CHARACTER_ORDER. Match the final launch and first rise head scales used
    # in character-render.ts before computing motion between the two poses.
    for row, (cat, launch_height, rise_height) in enumerate((
            ('zima', 80, 80), ('earl-grey', 84, 79),
            ('betty-davis', 89, 69), ('gracie-bell', 90, 78))):
        folder = ROOT / 'assets/characters' / cat
        launch = Image.open(folder / 'kitten-launch-sixty-four.webp').convert('RGBA')
        rise = Image.open(folder / 'kitten-rise-sixty-four.webp').convert('RGBA')
        first = launch.crop((7 * CELL_W, 7 * CELL_H, 8 * CELL_W, 8 * CELL_H))
        last = rise.crop((0, 0, CELL_W, CELL_H))
        ratio = rise_height / launch_height
        last = last.resize((round(CELL_W * ratio), round(CELL_H * ratio)), Image.Resampling.LANCZOS)
        end = Image.new('RGBA', first.size)
        end.alpha_composite(last, ((CELL_W - last.width) // 2, (CELL_H - last.height) // 2))
        for sample in range(16):
            frame = first if sample == 0 else end if sample == 15 else interpolate(model, first, end, sample / 15)
            atlas.alpha_composite(frame, (sample % 8 * CELL_W, (row * 2 + sample // 8) * CELL_H))
    atlas.save(ROOT / 'assets/characters/kitten-lift.webp', 'WEBP', lossless=True, method=6)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('character', nargs='?', choices=('zima', 'earl-grey', 'betty-davis', 'gracie-bell'))
    parser.add_argument('--lift', action='store_true')
    parser.add_argument('family', nargs='?', choices=('launch', 'rise', 'fall'))
    args = parser.parse_args()
    if args.lift:
        build_lift()
    elif args.character and args.family:
        run(args.character, args.family)
    else:
        parser.error('provide a character and family or --lift')
