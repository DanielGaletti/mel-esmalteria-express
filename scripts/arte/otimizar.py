"""Converte os PNG renderizados em WebP responsivos. Uso: python otimizar.py <pasta-png> public/img"""
import sys
from pathlib import Path
from PIL import Image

origem, destino = Path(sys.argv[1]), Path(sys.argv[2])
destino.mkdir(parents=True, exist_ok=True)
LARGURAS = {"hero-desktop": (2000, 1400), "hero-mobile": (1080, 720), "sobre": (1200, 640), "gel": (1200, 640), "esmaltes": (2000, 1000)}
for png in sorted(origem.glob("*.png")):
    img = Image.open(png).convert("RGB")
    for w in LARGURAS.get(png.stem, (960, 480)):
        img.resize((w, round(img.height * w / img.width)), Image.LANCZOS).save(destino / f"{png.stem}-{w}.webp", quality=80, method=6)
