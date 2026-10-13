"""Check packaged kitten event sheets for blank, duplicate, or dirty cells."""

import hashlib
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
CATS = ('zima', 'earl-grey', 'betty-davis', 'gracie-bell')
FAMILIES = ('apex', 'side-contact', 'underside-contact', 'boost-contact', 'top-contact', 'ground-land')


def check(path: Path) -> None:
    image = Image.open(path).convert('RGBA')
    if image.size != (1280, 912):
        raise AssertionError(f'{path}: unexpected size {image.size}')
    hashes = set()
    for index in range(64):
        cell = np.asarray(image.crop((index % 8 * 160, index // 8 * 114,
                                      (index % 8 + 1) * 160, (index // 8 + 1) * 114)))
        mask = cell[:, :, 3] >= 48
        area = int(mask.sum())
        if area < 500:
            raise AssertionError(f'{path}: blank or tiny cell {index}: {area}')
        labels, count = ndimage.label(mask)
        if count:
            sizes = np.bincount(labels.ravel())[1:]
            if int(sizes.max()) / area < 0.98:
                raise AssertionError(f'{path}: detached silhouette in cell {index}')
        if (np.any(cell[0, :, 3] > 80) or np.any(cell[-1, :, 3] > 80)
                or np.any(cell[:, 0, 3] > 80) or np.any(cell[:, -1, 3] > 80)):
            raise AssertionError(f'{path}: clipped silhouette in cell {index}')
        hashes.add(hashlib.sha256(cell.tobytes()).digest())
    if len(hashes) < 62:
        raise AssertionError(f'{path}: only {len(hashes)} distinct cells')
    print(f'{path.parent.name} {path.name}: {len(hashes)} distinct cells')


for cat in CATS:
    for family in FAMILIES:
        check(ROOT / 'assets/characters' / cat / f'kitten-{family}-sixty-four.webp')
