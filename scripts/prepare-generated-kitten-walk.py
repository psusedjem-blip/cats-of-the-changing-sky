"""Compress selected eight-pose kitten walk boards for runtime cleanup."""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
for character in ('zima', 'earl-grey', 'betty-davis', 'gracie-bell'):
    source = ROOT / 'art-source/characters' / character / 'kitten-walk-eight-generated.png'
    image = Image.open(source).convert('RGBA')
    if image.size != (1774, 887):
        raise ValueError(f'Unexpected {character} walk board size: {image.size}')
    target = ROOT / 'assets/characters' / character / 'kitten-walk-eight.webp'
    image.save(target, 'WEBP', quality=85, method=6)
    print(f'{character}: {target.stat().st_size:,} bytes')
