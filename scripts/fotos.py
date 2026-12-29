"""Baixa as fotos do Unsplash usadas no site e gera os WebP em public/img.
Uso: python scripts/fotos.py <pasta-dos-originais>   (requer Pillow)
Licença: https://unsplash.com/license (uso comercial livre). Autoria em FOTOS.md.
"""
import sys
import urllib.request
from pathlib import Path
from PIL import Image, ImageOps

# nome: (id do arquivo, proporção, larguras, centro do recorte)
CARD, GRANDE = (960, 480), (1200, 640)
FOTOS = {
    "hero": ("1659391542239-9648f307c0b1", 3 / 2, (2000, 1000), (0.5, 0.5)),
    "gel": ("1792679430323-e5a1c1f8f811", 6 / 7, GRANDE, (0.5, 0.5)),
    "sobre": ("1632345031435-8727f6897d53", 6 / 7, GRANDE, (0.5, 0.5)),
    "cat-maos": ("1690749138086-7422f71dc159", 4 / 5, CARD, (0.5, 0.5)),
    "cat-gel": ("1613457492120-4fcfbb7c3a5b", 4 / 5, CARD, (0.5, 0.5)),
    "cat-alongamento": ("1792679430537-e839a310e071", 4 / 5, CARD, (0.5, 0.5)),
    "cat-pes": ("1519419451778-14599a49ec41", 4 / 5, CARD, (0.5, 0.5)),
    "cat-cabelo": ("1629397685944-7073f5589754", 4 / 5, CARD, (0.5, 0.5)),
    "cat-estetica": ("1792679430669-caa0d70a9c52", 4 / 5, CARD, (0.5, 0.5)),
    "vermelho": ("1748163432725-454f46f68340", 4 / 5, CARD, (0.5, 0.5)),
    "love": ("1519014816548-bf5fe059798b", 4 / 5, CARD, (0.5, 0.5)),
    "francesinha": ("1612887390768-fb02affea7a6", 4 / 5, CARD, (0.5, 0.5)),
    "dourado": ("1770210257340-dc2b0f44642a", 4 / 5, CARD, (0.5, 0.5)),
    "decorada": ("1777287216954-2b4b22bb6bf2", 4 / 5, CARD, (0.5, 0.5)),
    "nude": ("1643648854897-7b5845b4c04c", 4 / 5, CARD, (0.5, 0.5)),
    "lilas": ("1633955726992-2b7c0d2d2a69", 4 / 5, CARD, (0.5, 0.5)),
    "glitter": ("1607779097040-26e80aa78e66", 4 / 5, CARD, (0.5, 0.5)),
    "tartaruga": ("1604654894610-df63bc536371", 4 / 5, CARD, (0.5, 0.5)),
}

originais = Path(sys.argv[1])
originais.mkdir(parents=True, exist_ok=True)
destino = Path(__file__).resolve().parent.parent / "public/img"
for nome, (foto, proporcao, larguras, centro) in FOTOS.items():
    arquivo = originais / f"{nome}.jpg"
    if not arquivo.exists():
        urllib.request.urlretrieve(f"https://images.unsplash.com/photo-{foto}?w=2000&q=85&fm=jpg", arquivo)
    img = Image.open(arquivo).convert("RGB")
    for w in larguras:
        ImageOps.fit(img, (w, round(w / proporcao)), Image.LANCZOS, centering=centro).save(
            destino / f"{nome}-{w}.webp", quality=78, method=6)
