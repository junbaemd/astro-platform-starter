#!/usr/bin/env python3
"""Generate the 1200x630 Open Graph image for junspine.com."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "og-image.png"
PORTRAIT = ROOT / "public" / "images" / "profile.jpg"

WIDTH, HEIGHT = 1200, 630
BG = (9, 14, 26)
INK = (248, 250, 252)
MUTED = (148, 163, 184)
ACCENT = (56, 189, 248)
LINE = (30, 41, 59)


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size=size, index=index)


def rounded_portrait(src: Image.Image, size: tuple[int, int], radius: int) -> Image.Image:
    portrait = src.convert("RGB")
    portrait = portrait.resize(size, Image.Resampling.LANCZOS)
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0], size[1]), radius=radius, fill=255)
    framed = Image.new("RGBA", size, (0, 0, 0, 0))
    framed.paste(portrait, (0, 0))
    framed.putalpha(mask)
    return framed


def main() -> None:
    image = Image.new("RGB", (WIDTH, HEIGHT), BG)
    overlay = Image.new("RGB", (WIDTH, HEIGHT), BG)
    glow = ImageDraw.Draw(overlay)
    glow.ellipse((-80, -120, 520, 420), fill=(15, 40, 78))
    glow.ellipse((720, 180, 1280, 760), fill=(12, 48, 84))
    image = Image.blend(image, overlay.filter(ImageFilter.GaussianBlur(48)), 0.55)
    draw = ImageDraw.Draw(image)

    sans = load_font("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 24)
    sans_small = load_font("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 20)
    sans_bold = load_font("/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf", 58)
    kr = load_font("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", 28, index=1)

    draw.rectangle((0, 0, 10, HEIGHT), fill=ACCENT)
    draw.text((64, 58), "JUNSPINE.COM", font=sans_small, fill=ACCENT)
    draw.text((64, 168), "Junseok Bae, MD", font=sans_bold, fill=INK)
    draw.text((64, 250), "배준석  ·  Endoscopic Spine Surgeon", font=kr, fill=ACCENT)
    draw.text(
        (64, 330),
        "Honorary President, Wooridul Spine Hospital, Seoul",
        font=sans,
        fill=INK,
    )
    draw.text(
        (64, 372),
        "Executive Editor, Neurospine",
        font=sans,
        fill=MUTED,
    )
    draw.text(
        (64, 408),
        "Associate Editor, European Spine Journal",
        font=sans,
        fill=MUTED,
    )
    draw.line((64, 500, 700, 500), fill=LINE, width=1)
    draw.text((64, 528), "Seoul  ·  ORCID  ·  Google Scholar", font=sans_small, fill=MUTED)

    portrait = rounded_portrait(Image.open(PORTRAIT), (340, 510), 28)
    shadow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle((812, 72, 1164, 594), radius=32, fill=(0, 0, 0, 90))
    image = image.convert("RGBA")
    image.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(16)))
    image.alpha_composite(portrait, (818, 60))
    image.convert("RGB").save(OUT, format="PNG", optimize=True)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
