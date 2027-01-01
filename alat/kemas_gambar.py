"""Mengecilkan hasil render, menyusun kerumunan, lalu menyimpan semuanya ke gambar/.

uv run --no-project --with pillow python alat/kemas_gambar.py FOLDER_HASIL
"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
R, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'gambar'
MASSA = ('kelinci1', 'kucing1', 'beruang1', 'tikus0', 'berang0', 'kancil0')
def simpan(g, w, nama): g.resize((w, round(g.height * w / g.width)), Image.LANCZOS).save(OUT / f'{nama}.webp', quality=86, alpha_quality=90, method=5)
def kemas(f):
    g, n = Image.open(f), f.stem
    if n.endswith('-belakang'): return
    if n.startswith('s-'): simpan(g.crop((0, 0, g.width, round(g.height * .95))), 1920, n)  # tepi bawah tanah dipotong
    elif n.startswith('f-'): simpan(g, min(g.width, 1700), n)
    elif n.startswith('b-'): simpan(g, min(g.width, 420), n)
    else: simpan(g, 640, n)
def massa():
    m = Image.new('RGBA', (2200, 560)); t = [Image.open(R / f'{n}-belakang.png').convert('RGBA').resize((360, 396), Image.LANCZOS) for n in MASSA]
    for baris, (y, geser) in enumerate(((0, -60), (150, -160))):
        for i in range(12): g = t[(i * 5 + baris * 2) % 6]; m.alpha_composite(g, (max(0, geser + i * 200 + 100), y + (i * 37) % 30))
    simpan(m, 1800, 'f-massa')
with ThreadPoolExecutor(6) as p: list(p.map(kemas, sorted(R.glob('*.png'))))
massa(); print(len(list(OUT.glob('*.webp'))), 'gambar,', sum(f.stat().st_size for f in OUT.glob('*.webp')) // 1024, 'KB')
