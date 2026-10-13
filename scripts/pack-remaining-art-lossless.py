"""Create lossless WebP runtime art from the remaining PNG sources.

Existing PNGs remain as editable art sources. The previously converted scenic
panels already have same-stem WebP files and are left untouched.
"""

from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
sources = sorted(ROOT.glob('assets/**/*.png'))
sources += sorted((ROOT / 'docs/images').glob('*-kitten-idle.png'))
converted = 0
verified = 0
saved = 0
for source in sources:
    target = source.with_suffix('.webp')
    original = Image.open(source).convert('RGBA')
    created = not target.exists()
    if created:
        original.save(target, 'WEBP', lossless=True, method=6)
    decoded = Image.open(target).convert('RGBA')
    left, right = np.asarray(original), np.asarray(decoded)
    same_alpha = np.array_equal(left[:, :, 3], right[:, :, 3])
    same_visible_color = np.array_equal(left[:, :, :3][left[:, :, 3] > 0],
                                        right[:, :, :3][left[:, :, 3] > 0])
    if original.size != decoded.size or not same_alpha or not same_visible_color:
        if created:
            target.unlink(missing_ok=True)
        raise ValueError(f'Visible pixels differ: {source.relative_to(ROOT)}')
    verified += 1
    if created:
        converted += 1
        saved += source.stat().st_size - target.stat().st_size
        print(f'{source.relative_to(ROOT)} -> {target.stat().st_size:,} bytes', flush=True)
print(f'{verified} source/WebP pairs verified; {converted} created; '
      f'{saved:,} source bytes saved by newly created files before ZIP packaging.')
