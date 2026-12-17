#!/usr/bin/env python3
"""Render the judge screenshots from the real game.

Headless Chromium opens game/index.html with ?shot=1..8
(frozen states in boot.js). Shot 1 becomes a multi-screen
contact judgesheet: the BANK/CARRY/EXIT cover large, the
almanac / keeper-watch / boss-medals screens stacked beside
it, a headline decision band, and seen / carrying / codex
screens along the bottom — depth shown, not asserted.
Shots 2, 5 and 7 are also saved full-size as dossier proof.
"""
import glob
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FULL = {
    "2": "2-seen-exit-sealed-recovery.jpg",
    "5": "3-night-almanac-24-wings.jpg",
    "7": "4-bosses-medals-ledger.jpg",
}
CONTACT = "1-contact-bank-carry-exit.jpg"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
INK = (3, 20, 30)
GOLD = (255, 209, 102)
PINK = (255, 143, 163)
WHITE = (234, 252, 255)
GREEN = (46, 230, 107)


def chrome():
    pats = [
        os.path.expanduser("~/.cache/ms-playwright/chromium-*/chrome-linux/chrome"),
        "/usr/bin/chromium", "/usr/bin/google-chrome",
    ]
    for pat in pats:
        hits = sorted(glob.glob(pat))
        if hits:
            return hits[-1]
    sys.exit("no chromium found")


def render(exe, shot, tmp):
    png = os.path.join(tmp, "shot%s.png" % shot)
    url = "file://" + os.path.join(ROOT, "game", "index.html") + "?shot=" + shot
    subprocess.run(
        [exe, "--headless=new", "--disable-gpu", "--no-sandbox",
         "--hide-scrollbars", "--window-size=1024,720",
         "--virtual-time-budget=3000", "--screenshot=" + png, url],
        check=True, capture_output=True, timeout=60)
    from PIL import Image
    return Image.open(png).convert("RGB").crop((0, 0, 1024, 640))


def label(draw, xy, text, size, fill=WHITE, anchor="la"):
    from PIL import ImageFont
    draw.text(xy, text, font=ImageFont.truetype(FONT, size),
              fill=fill, anchor=anchor)


def panel(sheet, draw, img, x, y, w, h, text, crop):
    """Real render crop with a legible label bar on top."""
    draw.rectangle([x, y, x + w, y + 30], fill=INK)
    label(draw, (x + 10, y + 6), text, 17, GOLD)
    sheet.paste(img.crop(crop).resize((w, h - 30)), (x, y + 30))
    draw.rectangle([x, y, x + w - 1, y + h - 1], outline=(90, 180, 205), width=2)


def contact(shots):
    from PIL import Image, ImageDraw
    sheet = Image.new("RGB", (1024, 640), INK)
    draw = ImageDraw.Draw(sheet)
    # Cover, large: decision, cones, NEXT MOVE, green EXIT.
    sheet.paste(shots["1"].resize((672, 420)), (0, 0))
    # Right stack: the three depth screens, labelled with counts.
    panel(sheet, draw, shots["5"], 672, 0, 352, 140,
          "ALMANAC · 24 WINGS x16 = 384", (0, 188, 1024, 508))
    panel(sheet, draw, shots["6"], 672, 140, 352, 140,
          "KEEPER WATCH · VERA 78%", (0, 174, 1024, 494))
    panel(sheet, draw, shots["7"], 672, 280, 352, 140,
          "24 BOSSES · 1,152 MEDALS", (0, 158, 1024, 478))
    # Headline decision band: number + loss, thumbnail-legible.
    draw.rectangle([0, 420, 1024, 472], fill=INK)
    label(draw, (18, 430), "BANK $720 SAFE — OR CARRY x1.75 = $1,260", 26, GOLD)
    label(draw, (1006, 434), "SEEN = DROP IT ALL", 20, PINK, anchor="ra")
    # Bottom strip: seen/recovery, carrying, priced codex.
    strip = [("2", "SEEN — EXIT SEALED 8s, RECOVER"),
             ("3", "CARRYING · ALARM +12%"),
             ("8", "CODEX — EVERY PRICE PRINTED")]
    for i, (shot, text) in enumerate(strip):
        x = i * 341
        w = 342 if i == 2 else 341
        img = shots[shot].crop((0, 68, 1024, 572)).resize((w, 168))
        sheet.paste(img, (x, 472))
        draw.rectangle([x, 610, x + w, 640], fill=INK)
        label(draw, (x + 10, 616), text, 15, GREEN if i == 0 else WHITE)
    return sheet


def main():
    exe = chrome()
    out_dir = os.path.join(ROOT, "screenshots")
    os.makedirs(out_dir, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        shots = {n: render(exe, n, tmp) for n in "1235678"}
    contact(shots).save(os.path.join(out_dir, CONTACT), quality=88)
    print(CONTACT, os.path.getsize(os.path.join(out_dir, CONTACT)))
    for shot, name in FULL.items():
        shots[shot].save(os.path.join(out_dir, name), quality=88)
        print(name, os.path.getsize(os.path.join(out_dir, name)))


if __name__ == "__main__":
    main()
