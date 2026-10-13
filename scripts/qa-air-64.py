"""Check every adult airborne cell for blanks, clipped art, and repeated frames."""

from pathlib import Path

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
failed = False
for cat in ('zima', 'earl-grey', 'betty-davis', 'gracie-bell'):
    for family in ('launch', 'rise', 'apex', 'fall'):
        path = ROOT / 'assets/characters' / cat / f'{family}-sixty-four.webp'
        sheet = Image.open(path).convert('RGBA')
        assert sheet.size == (2000, 1424), (path, sheet.size)
        frames = [sheet.crop((i % 8 * 250, i // 8 * 178,
                              (i % 8 + 1) * 250, (i // 8 + 1) * 178)) for i in range(64)]
        bad = []
        for index, frame in enumerate(frames):
            alpha = frame.getchannel('A').point(lambda a: 255 if a >= 130 else 0)
            bounds = alpha.getbbox()
            if not bounds or min(bounds[0], bounds[1], 250 - bounds[2], 178 - bounds[3]) < 2:
                bad.append(index)
        repeated = [i for i in range(63)
                    if ImageChops.difference(frames[i], frames[i + 1]).getbbox() is None]
        distinct = len(set(frame.tobytes() for frame in frames))
        print(f'{cat} {family}: {distinct}/64 distinct cells; boundary/blank={bad}; adjacent repeats={repeated}')
        failed |= bool(bad or repeated or distinct != 64)
if failed:
    raise SystemExit(1)
