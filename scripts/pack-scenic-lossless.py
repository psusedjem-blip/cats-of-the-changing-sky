"""Create pixel-identical WebP scenery to leave room for motion atlases.

The original PNGs remain in the repository as art sources. The extension
package includes only the verified WebP copies for these scenic layers.
"""

from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SEASONS = ('winter', 'spring', 'summer', 'autumn')
FESTIVALS = ('starlight-eve', 'great-egg-hunt', 'fireworks-fair', 'moonlit-masquerade')


def paths():
    for season in SEASONS:
        for part in ('continuous-world', 'upper-sky', 'starfield'):
            yield ROOT / 'assets/themes' / season / f'{season}-{part}-v1.png'
    for festival in FESTIVALS:
        for part in ('world', 'upper-sky', 'starfield'):
            yield ROOT / 'assets/themes' / festival / f'{part}.png'


saved = 0
for source in paths():
    target = source.with_suffix('.webp')
    original = Image.open(source).convert('RGBA')
    original.save(target, 'WEBP', lossless=True, method=6)
    decoded = Image.open(target).convert('RGBA')
    if original.size != decoded.size or not np.array_equal(np.asarray(original), np.asarray(decoded)):
        target.unlink(missing_ok=True)
        raise ValueError(f'WebP pixels differ from {source}')
    saved += source.stat().st_size - target.stat().st_size
    print(f'{source.relative_to(ROOT)} -> {target.stat().st_size:,} bytes', flush=True)
print(f'Lossless assets save {saved:,} raw bytes before ZIP packaging.')
