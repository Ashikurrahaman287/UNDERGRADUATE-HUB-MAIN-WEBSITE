from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "images" / "brand" / "White UH Monogram Emblem.png"
OG_DIR = ROOT / "public" / "images" / "og"
APP_DIR = ROOT / "src" / "app"
QA_DIR = ROOT / "qa" / "screenshots" / "task-19"

OG_PATH = OG_DIR / "undergraduate-hub-og.png"
ICON_PATH = APP_DIR / "icon.png"
APPLE_ICON_PATH = APP_DIR / "apple-icon.png"
FAVICON_PATH = APP_DIR / "favicon.ico"

SCALE = 4
WIDTH = 1200
HEIGHT = 630

FONT_REGULAR = r"C:\Windows\Fonts\segoeui.ttf"
FONT_SEMIBOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_LIGHT = r"C:\Windows\Fonts\segoeuil.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def rounded_rect(draw: ImageDraw.ImageDraw, box, radius, fill):
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def add_glow(base: Image.Image, center, radius, color):
    glow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(glow)
    cx, cy = center
    radius = int(radius)
    for step in range(radius, 0, -8):
        alpha = int(22 * (1 - step / radius))
        draw.ellipse(
            (cx - step, cy - step, cx + step, cy + step),
            fill=(color[0], color[1], color[2], alpha),
        )
    glow = glow.filter(ImageFilter.GaussianBlur(radius // 5))
    base.alpha_composite(glow)


def fit_mark(size: int, padding: int) -> Image.Image:
    mark = Image.open(SOURCE).convert("RGBA")
    target = size - padding * 2
    mark = ImageOps.contain(mark, (target, target), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    return canvas


def create_og() -> Image.Image:
    w = WIDTH * SCALE
    h = HEIGHT * SCALE
    canvas = Image.new("RGBA", (w, h), (5, 6, 9, 255))

    # Restrained deep navy-to-black atmospheric field.
    draw = ImageDraw.Draw(canvas)
    for y in range(h):
        progress = y / h
        r = int(5 + 7 * progress)
        g = int(6 + 9 * progress)
        b = int(9 + 22 * progress)
        draw.line((0, y, w, y), fill=(r, g, b, 255))

    add_glow(canvas, (w * 0.78, h * 0.48), h * 0.34, (49, 91, 255))

    # Fine editorial rules and a controlled cobalt accent.
    draw = ImageDraw.Draw(canvas)
    draw.line((80 * SCALE, 86 * SCALE, 1120 * SCALE, 86 * SCALE), fill=(231, 233, 239, 38), width=1 * SCALE)
    draw.line((80 * SCALE, 544 * SCALE, 1120 * SCALE, 544 * SCALE), fill=(231, 233, 239, 24), width=1 * SCALE)
    draw.rectangle((80 * SCALE, 112 * SCALE, 86 * SCALE, 182 * SCALE), fill=(82, 118, 255, 255))

    eyebrow = font(FONT_SEMIBOLD, 18 * SCALE)
    title = font(FONT_LIGHT, 74 * SCALE)
    title_bold = font(FONT_SEMIBOLD, 74 * SCALE)
    body = font(FONT_REGULAR, 24 * SCALE)
    footer = font(FONT_SEMIBOLD, 14 * SCALE)

    draw.text((112 * SCALE, 112 * SCALE), "UNDERGRADUATE HUB", font=eyebrow, fill=(130, 150, 217, 255))

    draw.text((112 * SCALE, 196 * SCALE), "Building What", font=title, fill=(255, 255, 255, 255))
    draw.text((112 * SCALE, 282 * SCALE), "Comes Next.", font=title_bold, fill=(82, 118, 255, 255))

    description = "An independent venture group building businesses, platforms and experiences for the next generation."
    words = description.split()
    lines = []
    current = ""
    max_width = 610 * SCALE
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textbbox((0, 0), candidate, font=body)[2] <= max_width:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)

    y = 390 * SCALE
    for line in lines[:3]:
        draw.text((112 * SCALE, y), line, font=body, fill=(231, 233, 239, 255))
        y += 34 * SCALE

    draw.text((112 * SCALE, 510 * SCALE), "UNDERGRADUATEHUB.COM", font=footer, fill=(130, 150, 217, 255))

    mark = fit_mark(430 * SCALE, 18 * SCALE)
    canvas.alpha_composite(mark, (760 * SCALE, 100 * SCALE))

    # Add a quiet structural frame around the monogram.
    draw = ImageDraw.Draw(canvas)
    box = (780 * SCALE, 120 * SCALE, 1170 * SCALE, 510 * SCALE)
    draw.rounded_rectangle(box, radius=18 * SCALE, outline=(231, 233, 239, 34), width=1 * SCALE)

    result = canvas.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS).convert("RGB")
    return result


def create_icon(size: int, padding: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (5, 6, 9, 255))
    mark = fit_mark(size, padding)
    canvas.alpha_composite(mark)
    return canvas.convert("RGBA")


def main():
    OG_DIR.mkdir(parents=True, exist_ok=True)
    APP_DIR.mkdir(parents=True, exist_ok=True)
    QA_DIR.mkdir(parents=True, exist_ok=True)

    og = create_og()
    og.save(OG_PATH, "PNG", optimize=True)

    icon512 = create_icon(512, 64)
    icon512.save(ICON_PATH, "PNG", optimize=True)

    apple180 = create_icon(180, 22)
    apple180.save(APPLE_ICON_PATH, "PNG", optimize=True)

    favicon = create_icon(48, 7)
    favicon.save(FAVICON_PATH, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

    # QA captures for full-size and reduced-preview review.
    og.save(QA_DIR / "undergraduate-hub-og-full.png", "PNG", optimize=True)
    og.resize((600, 315), Image.Resampling.LANCZOS).save(QA_DIR / "undergraduate-hub-og-reduced.png", "PNG", optimize=True)
    icon512.resize((512, 512), Image.Resampling.LANCZOS).save(QA_DIR / "app-icon-512.png", "PNG", optimize=True)
    apple180.resize((180, 180), Image.Resampling.LANCZOS).save(QA_DIR / "apple-icon-180.png", "PNG", optimize=True)
    favicon.resize((32, 32), Image.Resampling.LANCZOS).save(QA_DIR / "favicon-32.png", "PNG", optimize=True)

    print(f"Created {OG_PATH}")
    print(f"Created {ICON_PATH}")
    print(f"Created {APPLE_ICON_PATH}")
    print(f"Created {FAVICON_PATH}")


if __name__ == "__main__":
    main()
