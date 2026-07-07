from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
ASSETS.mkdir(exist_ok=True)


def font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
    ]
    for candidate in candidates:
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue
    return ImageFont.load_default()


def rounded(draw, xy, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def make_studio():
    w, h = 1400, 1200
    img = Image.new("RGB", (w, h), "#f8fafc")
    draw = ImageDraw.Draw(img)

    for y in range(h):
        blend = y / h
        r = int(248 * (1 - blend) + 226 * blend)
        g = int(250 * (1 - blend) + 241 * blend)
        b = int(252 * (1 - blend) + 248 * blend)
        draw.line([(0, y), (w, y)], fill=(r, g, b))

    draw.ellipse((820, -140, 1530, 520), fill="#d7f7ed")
    draw.ellipse((-190, 570, 430, 1320), fill="#dbeafe")
    draw.rectangle((0, 835, w, h), fill="#e8eef6")

    rounded(draw, (144, 102, 1245, 820), 34, "#ffffff", "#d9e5f2", 4)
    rounded(draw, (205, 162, 690, 512), 24, "#111827")
    for i, color in enumerate(["#0057d9", "#00c897", "#ffc857", "#f8fafc"]):
        draw.arc((250 + i * 26, 210 + i * 16, 610 - i * 26, 570 - i * 16), 204, 336, fill=color, width=9)
    draw.text((245, 592), "Live pitch coach", fill="#111827", font=font(34, True))
    draw.text((245, 642), "C major scale - 92% accuracy", fill="#64748b", font=font(24))

    rounded(draw, (750, 162, 1168, 388), 24, "#eff6ff", "#cfe0f4", 3)
    draw.text((790, 205), "Today's Plan", fill="#111827", font=font(36, True))
    plan = ["Piano: chord inversions", "Voice: breath control", "Theory: intervals quiz"]
    for idx, item in enumerate(plan):
        y = 270 + idx * 44
        draw.ellipse((795, y + 6, 815, y + 26), fill=["#0057d9", "#00c897", "#ffc857"][idx])
        draw.text((832, y), item, fill="#334155", font=font(24))

    rounded(draw, (750, 430, 1168, 735), 24, "#f0fdf4", "#cdeedd", 3)
    draw.text((790, 470), "AI Feedback", fill="#111827", font=font(34, True))
    feedback = ["Pitch centered", "Rhythm needs 8th-note drill", "Relax jaw on high notes"]
    for idx, item in enumerate(feedback):
        draw.text((790, 535 + idx * 48), item, fill="#334155", font=font(24))

    rounded(draw, (180, 862, 1010, 1015), 26, "#111827")
    key_w = 56
    for i in range(14):
        x = 220 + i * key_w
        rounded(draw, (x, 882, x + 48, 995), 5, "#ffffff", "#cbd5e1", 2)
    for i in [1, 3, 6, 8, 10]:
        x = 220 + i * key_w - 17
        rounded(draw, (x, 882, x + 34, 952), 4, "#111827")

    draw.line((1010, 820, 1160, 1010), fill="#8b5cf6", width=18)
    draw.line((1125, 798, 1192, 874), fill="#0057d9", width=22)
    draw.ellipse((1100, 735, 1205, 830), fill="#ffc857", outline="#111827", width=5)
    draw.rectangle((1144, 812, 1173, 1015), fill="#8b5cf6")

    draw.ellipse((156, 720, 300, 864), fill="#00c897", outline="#111827", width=5)
    draw.rectangle((217, 545, 239, 752), fill="#111827")
    draw.ellipse((180, 500, 276, 578), fill="#0057d9", outline="#111827", width=5)
    draw.line((228, 578, 228, 720), fill="#f8fafc", width=3)

    rounded(draw, (94, 54, 430, 134), 16, "#0057d9")
    draw.text((122, 77), "ByteVie Music AI", fill="#ffffff", font=font(27, True))

    img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=110, threshold=3))
    img.save(ASSETS / "bytevie-studio.png", quality=94)


def make_icon(size):
    img = Image.new("RGB", (size, size), "#0057d9")
    draw = ImageDraw.Draw(img)
    margin = size * 0.12
    rounded(draw, (margin, margin, size - margin, size - margin), int(size * 0.12), "#ffffff")
    draw.text((size * 0.25, size * 0.29), "BV", fill="#0057d9", font=font(int(size * 0.2), True))
    draw.arc((size * 0.25, size * 0.42, size * 0.76, size * 0.76), 200, 340, fill="#00c897", width=max(6, int(size * 0.035)))
    draw.ellipse((size * 0.66, size * 0.58, size * 0.76, size * 0.68), fill="#ffc857")
    img.save(ASSETS / f"icon-{size}.png")


if __name__ == "__main__":
    make_studio()
    make_icon(192)
    make_icon(512)
