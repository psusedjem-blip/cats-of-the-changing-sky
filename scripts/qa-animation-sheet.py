"""Inspect a generated sprite sheet before it can be used in the game.

This is read-only. It reports opaque pixels at cell boundaries and pairs of
near-identical frames, two failure modes that have affected generated walks.
"""

import argparse
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageStat


def inspect(path: Path, columns: int, rows: int, alpha_floor: int, duplicate_limit: float) -> dict:
    image = Image.open(path).convert("RGBA")
    frames = []
    signatures = []
    for index in range(columns * rows):
        column, row = index % columns, index // columns
        left, right = round(column * image.width / columns), round((column + 1) * image.width / columns)
        top, bottom = round(row * image.height / rows), round((row + 1) * image.height / rows)
        cell = image.crop((left, top, right, bottom))
        width, height = cell.size
        alpha = cell.getchannel("A").point(lambda value: 255 if value >= alpha_floor else 0)
        bbox = alpha.getbbox()
        touches = []
        if bbox:
            if bbox[0] == 0:
                touches.append("left")
            if bbox[1] == 0:
                touches.append("top")
            if bbox[2] == width:
                touches.append("right")
            if bbox[3] == height:
                touches.append("bottom")
        frames.append({"index": index, "bounds": bbox, "touches": touches})
        # Composite on a neutral field to compare the visible result, including alpha.
        flat = Image.new("RGB", cell.size, (80, 80, 80))
        flat.paste(cell, mask=cell.getchannel("A"))
        signatures.append(flat.resize((128, 128), Image.Resampling.LANCZOS))
    duplicates = []
    for first in range(len(signatures)):
        for second in range(first + 1, len(signatures)):
            difference = ImageChops.difference(signatures[first], signatures[second])
            mean = sum(ImageStat.Stat(difference).mean) / (3 * 255)
            if mean <= duplicate_limit:
                duplicates.append({"frames": [first, second], "difference": round(mean, 4)})
    return {"file": str(path), "grid": [columns, rows], "size": list(image.size),
            "frames": frames, "near_duplicates": duplicates}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image", type=Path)
    parser.add_argument("--columns", type=int, default=4)
    parser.add_argument("--rows", type=int, default=2)
    parser.add_argument("--alpha-floor", type=int, default=130)
    parser.add_argument("--duplicate-limit", type=float, default=0.10,
                        help="Normalized visual difference below which two cells are flagged for review")
    args = parser.parse_args()
    print(json.dumps(inspect(args.image, args.columns, args.rows,
                             args.alpha_floor, args.duplicate_limit), indent=2))


if __name__ == "__main__":
    main()
