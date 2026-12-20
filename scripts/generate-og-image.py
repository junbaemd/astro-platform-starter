#!/usr/bin/env python3
"""Generate the 1200x630 Open Graph image for junspine.com."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "og-image.png"

WIDTH, HEIGHT = 1200, 630
BG = (250, 250, 248)
INK = (26, 35, 48)
MUTED = (91, 100, 112)
NAVY = (27, 61, 79)
LINE = (228, 223, 214)


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size=size, index=index)


def main() -> None:
    image = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(image)

    serif = load_font("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 72)
    serif_small = load_font("/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf", 32)
    sans = load_font("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 26)
    sans_small = load_font("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 22)
    kr = load_font("/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc", 30, index=1)

    draw.rectangle((0, 0, 18, HEIGHT), fill=NAVY)
    draw.line((72, 118, 1128, 118), fill=LINE, width=1)
    draw.line((72, 512, 1128, 512), fill=LINE, width=1)

    draw.text((72, 58), "JUNSPINE.COM", font=sans_small, fill=NAVY)
    draw.text((72, 168), "Junseok Bae, MD", font=serif, fill=INK)
    draw.text((72, 262), "배준석  ·  Endoscopic & Minimally Invasive Spine Surgeon", font=kr, fill=NAVY)
    draw.text(
        (72, 330),
        "Honorary President, Wooridul Spine Hospital, Seoul",
        font=sans,
        fill=INK,
    )
    draw.text(
        (72, 372),
        "Executive Editor, Neurospine  ·  Associate Editor, European Spine Journal",
        font=sans,
        fill=MUTED,
    )
    draw.text((72, 548), "Seoul  ·  ORCID  ·  Google Scholar", font=sans_small, fill=MUTED)
    draw.text((980, 548), "Official profile", font=serif_small, fill=NAVY)

    image.save(OUT, format="PNG", optimize=True)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
