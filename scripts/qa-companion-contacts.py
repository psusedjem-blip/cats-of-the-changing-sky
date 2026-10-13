"""Check adult event atlases for distinct, clean, unclipped source poses."""

import hashlib
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
for cat in ('earl-grey', 'betty-davis', 'gracie-bell'):
    for family in ('side-contact', 'underside-contact', 'boost-contact', 'top-contact'):
        path = ROOT / 'assets/characters' / cat / f'{family}-sixteen.webp'
        sheet = Image.open(path).convert('RGBA')
        if sheet.size != (640, 456):
            raise AssertionError(f'{path}: {sheet.size}')
        hashes = set()
        for i in range(16):
            cell = np.asarray(sheet.crop((i % 4 * 160, i // 4 * 114,
                                          (i % 4 + 1) * 160, (i // 4 + 1) * 114)))
            mask = cell[:, :, 3] >= 48
            area = int(mask.sum())
            labels, count = ndimage.label(mask)
            sizes = np.bincount(labels.ravel())[1:] if count else np.array([])
            if area < 450 or not len(sizes) or int(sizes.max()) / area < 0.98:
                raise AssertionError(f'{path}: blank or detached cell {i}')
            if any(np.any(edge > 80) for edge in (cell[0, :, 3], cell[-1, :, 3],
                                                  cell[:, 0, 3], cell[:, -1, 3])):
                raise AssertionError(f'{path}: clipped cell {i}')
            hashes.add(hashlib.sha256(cell.tobytes()).digest())
        if len(hashes) != 16:
            raise AssertionError(f'{path}: {len(hashes)} distinct cells')
        print(f'{cat} {family}: 16 distinct, intact cells')
