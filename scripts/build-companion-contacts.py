"""Build adult contact in-betweens from approved fall, event, and recovery art."""

import runpy

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw
from scipy import ndimage

pipeline = runpy.run_path(__file__.replace('build-companion-contacts.py', 'prepare-companion-air-64.py'))
ROOT, interpolate = pipeline['ROOT'], pipeline['interpolate']
CATS = ('earl-grey', 'betty-davis', 'gracie-bell')
FAMILIES = ('side-contact', 'underside-contact', 'boost-contact', 'top-contact')


def fit(image):
    image = image.convert('RGBA')
    bounds = image.getchannel('A').point(lambda a: 255 if a >= 48 else 0).getbbox()
    if not bounds:
        raise ValueError('Blank adult event source')
    cut = image.crop(bounds)
    scale = min(220 / cut.width, 125 / cut.height)
    cut = cut.resize((round(cut.width * scale), round(cut.height * scale)), Image.Resampling.LANCZOS)
    canvas = Image.new('RGBA', (250, 178))
    canvas.alpha_composite(cut, ((250 - cut.width) // 2, (178 - cut.height) // 2))
    return canvas


def clean(frame):
    pixels = np.asarray(frame).copy()
    labels, count = ndimage.label(pixels[:, :, 3] >= 48)
    if count:
        sizes = np.bincount(labels.ravel())
        sizes[0] = 0
        pixels[:, :, 3] = np.where(labels == np.argmax(sizes), pixels[:, :, 3], 0)
    return Image.fromarray(pixels, 'RGBA')


def build(cat, family, model):
    base = ROOT / 'assets/characters' / cat
    fall = Image.open(base / 'fall-sixty-four.webp')
    finish = Image.open(base / ('ground-land-sixty-four.webp' if family == 'top-contact' else 'launch-sixty-four.webp'))
    keys = [fit(fall.crop((1750, 1246, 2000, 1424))),
            fit(Image.open(base / f'{family}.webp')),
            fit(finish.crop((0, 0, 250, 178)))]
    atlas = Image.new('RGBA', (640, 456))
    preview = Image.new('RGB', (640, 4 * 132), '#233345')
    label = ImageDraw.Draw(preview)
    for i in range(16):
        phase = i * 2 / 15
        a = min(1, int(phase))
        amount = phase - a
        frame = keys[a] if amount < 0.0001 else keys[a + 1] if amount > 0.9999 else interpolate(model, keys[a], keys[a + 1], amount)
        frame = clean(frame).resize((160, 114), Image.Resampling.LANCZOS)
        x, y = i % 4 * 160, i // 4 * 114
        atlas.alpha_composite(frame, (x, y))
        py = i // 4 * 132
        preview.paste(frame, (x, py), frame)
        label.text((x + 3, py + 115), str(i), fill='white')
    target = base / f'{family}-sixteen.webp'
    atlas.save(target, 'WEBP', quality=92, method=6, exact=True)
    preview.save(ROOT / 'review' / f'{cat}-adult-{family}-16-preview.jpg', quality=94)
    print(f'{target}: {target.stat().st_size:,} bytes', flush=True)


model = ort.InferenceSession(str(ROOT / 'review/rife49.onnx'), providers=['CPUExecutionProvider'])
for cat in CATS:
    for family in FAMILIES:
        build(cat, family, model)
