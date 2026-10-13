"""Derive compact kitten event atlases from approved playable pose keys.

RIFE fills time between existing silhouettes. These are motion in-betweens,
not newly painted independent poses. Review output at game scale before use.
"""

import argparse
import runpy
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw
from scipy import ndimage

pipeline = runpy.run_path(__file__.replace('build-kitten-events.py', 'prepare-kitten-air-64.py'))
ROOT, clean_key, interpolate = (pipeline[name] for name in ('ROOT', 'clean_key', 'interpolate'))
CATS = ('zima', 'earl-grey', 'betty-davis', 'gracie-bell')
FAMILIES = ('apex', 'side-contact', 'underside-contact', 'boost-contact', 'top-contact', 'ground-land')
CELL = (160, 114)


def silhouette(frame: Image.Image) -> Image.Image:
    pixels = np.asarray(frame).copy()
    mask = pixels[:, :, 3] >= 48
    labels, count = ndimage.label(mask)
    if count:
        sizes = np.bincount(labels.ravel())
        sizes[0] = 0
        keep = labels == np.argmax(sizes)
        pixels[:, :, 3] = np.where(keep, pixels[:, :, 3], 0)
    return Image.fromarray(pixels, 'RGBA')


def path_frame(model, keys, idle, family, sample):
    if family == 'apex':
        segments = (keys[7], keys[8])
    elif family == 'ground-land':
        segments = (keys[11], keys[15], idle)
    else:
        contact = {'side-contact': 12, 'underside-contact': 13,
                   'boost-contact': 14, 'top-contact': 15}[family]
        segments = (keys[11], keys[contact], keys[0])
    phase = sample * (len(segments) - 1) / 63
    left = min(len(segments) - 2, int(phase))
    amount = phase - left
    if amount < 0.0001:
        return segments[left]
    if amount > 0.9999:
        return segments[left + 1]
    return interpolate(model, segments[left], segments[left + 1], amount)


def build(cat, model, family):
    src = Image.open(ROOT / 'assets/characters' / cat / 'kitten-air-poses.webp').convert('RGBA')
    ground = Image.open(ROOT / 'assets/characters' / cat / 'kitten-poses.webp').convert('RGBA')
    keys = [clean_key(src, i) for i in range(16)]
    idle = clean_key(ground, 0)
    atlas = Image.new('RGBA', (CELL[0] * 8, CELL[1] * 8))
    preview = Image.new('RGB', (CELL[0] * 8, (CELL[1] + 18) * 8), '#233345')
    label = ImageDraw.Draw(preview)
    for sample in range(64):
        frame = silhouette(path_frame(model, keys, idle, family, sample))
        frame = frame.resize(CELL, Image.Resampling.LANCZOS)
        x, y = sample % 8 * CELL[0], sample // 8 * CELL[1]
        atlas.alpha_composite(frame, (x, y))
        py = sample // 8 * (CELL[1] + 18)
        preview.paste(frame, (x, py), frame)
        label.text((x + 4, py + CELL[1] + 2), str(sample), fill='white')
    target = ROOT / 'assets/characters' / cat / f'kitten-{family}-sixty-four.webp'
    atlas.save(target, 'WEBP', quality=92, method=6, exact=True)
    review = ROOT / 'review' / f'{cat}-kitten-{family}-64-preview.jpg'
    preview.save(review, quality=93)
    print(f'{target}: {target.stat().st_size:,} bytes', flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--cat', choices=CATS)
    parser.add_argument('--family', choices=FAMILIES)
    args = parser.parse_args()
    model = ort.InferenceSession(str(ROOT / 'review/rife49.onnx'), providers=['CPUExecutionProvider'])
    for cat in (args.cat,) if args.cat else CATS:
        for family in (args.family,) if args.family else FAMILIES:
            build(cat, model, family)


if __name__ == '__main__':
    main()
