"""Semua gambar Gerbang Bubu. Bahan, garis tepi, dan cahayanya sama dengan Kopi Bubu.

blender -b --factory-startup -P alat/blender/gerbang.py -- FOLDER_HASIL [nama ...]
Tanpa nama, semua gambar dirender. heroes.py dan aset.py adalah salinan dari kopi-bubu.
"""
import bpy, math, os, sys
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import aset as A, heroes as H
from aset import *
OUT, MAU = H.args[0], H.args[1:]
HD = 2  # pengali resolusi tokoh; tempat dan benda memakai 1,5
NAVI, NAVI2, EMAS, BATU, BATU2, TANAH, RUMPUT = '#3f5a94', '#2f4270', '#ffd042', '#e9d3b4', '#cfae88', '#f0d6a4', '#93cf7c'

# ================= warga =================
def pakaian(P, q):
    t, h, hat = P['torso'], P['head'], P['hat']; c2 = q.get('aksen', KUNING)
    for m in q.get('motif', []):
        if m == 'garis': [H.band(c2, P, z, z + .07, .013) for z in (-.3, -.13, .04)]
        if m == 'kemeja': kerah(t); [ball(c2, t, H.on_body(0, z, .012), (.03, .02, .03), line=0) for z in (.08, -.06, -.2)]
        if m == 'syal':
            lathe(c2, t, [(.3, .4), (.42, .37), (.46, .3), (.4, .22), (.28, .22)], sy=.92); plate(c2, t, [(-.07, .1), (.07, .1), (.09, -.22), (-.05, -.22)], .05, (.17, -.4, .12), (-.1, .1, 0), line=.02)
        if m == 'dasi': kerah(t); plate(c2, t, [(-.045, .2), (.045, .2), (.075, -.12), (0, -.2), (-.075, -.12)], .03, (0, -.4, .06), (-.09, 0, 0), line=.018)
        if m == 'baju-kerja':
            plate(c2, t, [(-.2, -.12), (.2, -.12), (.17, .18), (-.17, .18)], .05, (0, -.39, .0), (-.1, 0, 0)); H.band(c2, P, -.34, -.1, .02)
            for e in (-1, 1): tube(c2, t, [(e * .15, -.39, .16), (e * .2, -.3, .28), (e * .2, -.1, .36)], .028, line=.012); ball(EMAS, t, (e * .14, -.42, .13), .028, line=0)
        if m == 'tas': tube(KAYU3, t, [(-.3, -.16, .33), (0, -.42, .1), (.36, -.3, -.12)], .026, line=.012); box(KAYU2, t, (.42, -.22, -.2), (.3, .2, .24), r=.05, line=.022)
        if m == 'kacamata': kacamata(P, GELAP)
        if m == 'caping': lathe('#eac983', hat, [(0, .42), (.12, .36), (.5, .1), (.84, -.12), (.86, -.17), (.5, -.03), (0, .1)], sy=.9)
        if m == 'topi': lathe(c2, hat, [(0, .24), (.25, .22), (.4, .1), (.46, -.08), (.44, -.12)], sy=.9); box(c2, hat, (0, -.46, -.06), (.5, .3, .05), r=.024, rot=(.2, 0, 0), line=.022)
        if m == 'bunga':
            o = empty('b', h, on_head(.42 * q.get('sisi', 1), .3, .02)); [ball(c2, o, (math.cos(b) * .085, -.03, math.sin(b) * .085), (.065, .035, .065), line=.014) for b in [i / 5 * H.TAU for i in range(5)]]; ball(KUNING, o, (0, -.07, 0), .045, line=0)
        if m == 'belang': [tube(q['garis'], h, [on_head(x, .5, .012), on_head(x * .9, .36, .012)], .024, line=0) for x in q.get('jumlah_belang', (-.12, 0, .12))]
        if m == 'tahi': ball('#35201f', h, on_head(q.get('letak', .2), -.24, .0), (.045, .02, .045), line=0)
        if m == 'plester': o = empty('pl', h, on_head(.33, .24, .012)); o.rotation_euler = face_rot(.33, .24); box('#fff3dc', o, (0, 0, 0), (.3, .03, .11), r=.04, rot=(0, .5, 0), line=.014); box('#f4b8a0', o, (0, -.018, 0), (.1, .02, .1), r=.01, rot=(0, .5, 0), line=0)
        if m == 'gigi': [box(PUTIH, h, on_head(e * .032, -.2, .035), (.058, .025, .085), r=.012, line=.008) for e in (-1, 1)]
        if m == 'tikus':
            for s, k in ((-1, 'L'), (1, 'R')): e = P['ear' + k] = empty('ear', h, (s * .62, .04, H.HC + .42)); ball(q['bulu'], e, (s * .06, 0, .06), (.33, .09, .33)); ball('#ffb3b8', e, (s * .06, -.07, .06), (.22, .04, .22), line=0)
            for s in (-1, 1): [tube(GELAP, h, [on_head(s * .2, z, .02), (s * .56, -.62, H.HC + z * 1.3 + .02)], .008, line=0) for z in (-.12, -.18)]
        if m == 'kumis': [tube(GELAP, h, [on_head(s * .2, z, .02), (s * .56, -.62, H.HC + z * 1.3 + .02)], .008, line=0) for s in (-1, 1) for z in (-.12, -.18)]
        if m == 'bando-kelinci':
            tube(MERAH, h, [(math.cos(a) * .7, -.12, H.HC + math.sin(a) * .56) for a in [math.pi * i / 16 for i in range(2, 15)]], .034, line=.014)
            for s in (-1, 1): ball(PUTIH, h, (s * .17, -.1, H.HC + .82), (.12, .07, .3), rot=(0, s * .16 + (.35 if s > 0 else 0), 0)); ball('#ffb3b8', h, (s * .17, -.165, H.HC + .82), (.06, .03, .2), rot=(0, s * .16 + (.35 if s > 0 else 0), 0), line=0)
        if m == 'selendang': lathe(c2, t, [(.26, .42), (.42, .38), (.5, .22), (.52, .04), (.49, .02)], sy=.92, wave=.02, n=10); ball(EMAS, t, (0, -.48, .14), .05, line=.014)
        if m == 'sanggul': ball(q['ubun'], h, (0, .06, H.HC + .62), (.26, .22, .2)); ball(c2, h, (0, -.12, H.HC + .56), (.07, .05, .05), line=.012)
        if m == 'penjaga':
            kerah(t); plate(NAVI2, t, [(-.045, .2), (.045, .2), (.07, -.12), (0, -.19), (-.07, -.12)], .03, (0, -.4, .06), (-.09, 0, 0), line=.016); H.band(NAVI2, P, -.24, -.14, .022, line=.012); box(EMAS, t, (0, -.42, -.19), (.13, .04, .1), r=.015, line=.014)
            plate(EMAS, t, H.STAR(.085), .025, (.21, -.36, .12), (-.2, 0, .4), line=.014)
            for e in (-1, 1): box(EMAS, t, (e * .33, 0, .34), (.17, .2, .05), r=.02, rot=(0, e * .5, 0), line=.014)
            lathe(q['atas'], hat, [(0, .3), (.4, .28), (.6, .2), (.62, .13), (.46, .04), (.46, -.1)], sy=.9); lathe(NAVI2, hat, [(.462, .05), (.475, .05), (.475, -.1), (.462, -.1)], sy=.9, line=.012)
            box(NAVI2, hat, (0, -.46, -.09), (.6, .3, .05), r=.024, rot=(.3, 0, 0), line=.022); b = empty('b', hat, (0, -.5, .13)); ball(MERAH, b, (0, 0, 0), (.1, .05, .11), line=.016); [ball('#7cc24e', b, (e * .04, -.02, .09), (.05, .03, .025), rot=(0, e * .4, 0), line=.01) for e in (-1, 1)]

def W_(jenis, bulu, atas, motif, aksen=KUNING, **k):
    dasar = {'kelinci': dict(telinga='kelinci'), 'kucing': dict(telinga='kucing', moncong='#fff8ee'), 'kancil': dict(telinga='kancil', moncong='#fff0d8'),
             'beruang': dict(telinga='bulat', moncong='#f5d9b4', dalam='#f5d9b4'), 'berang': dict(telinga='kecil', moncong='#f2d3ac', dalam='#7a4a2c'), 'tikus': dict(telinga='', moncong='#fff3ee')}[jenis]
    ekstra = {'kucing': ['belang', 'kumis'], 'berang': ['gigi'], 'tikus': ['tikus']}.get(jenis, [])
    q = dict(dasar, bulu=bulu, atas=atas, motif=ekstra + motif, aksen=aksen, kaki='#5b6796', sepatu='#4a4468'); q.update(k); q['baju'] = lambda P: pakaian(P, q); return q
G = lambda c: dict(garis=c)
WARGA = {
    'kelinci0': W_('kelinci', '#fff1e6', '#ffb84d', ['syal'], MERAH), 'kelinci1': W_('kelinci', '#c08a68', '#8ed0b8', ['kemeja'], KUNING), 'kelinci2': W_('kelinci', '#a9b2c6', '#ffd9e2', ['bunga'], MERAH),
    'kucing0': W_('kucing', '#a4aec4', PUTIH, ['dasi'], MERAH, **G('#76819c')), 'kucing1': W_('kucing', '#ffb765', '#a9d3f5', ['garis'], PUTIH, **G('#e0843c')), 'kucing2': W_('kucing', '#fffaf2', '#a98be0', ['kemeja', 'kacamata'], KUNING, **G('#e6d3bd')),
    'kancil0': W_('kancil', '#e9ae72', '#4db36d', ['tas'], KUNING), 'kancil1': W_('kancil', '#9a5f42', '#ffd9a0', ['baju-kerja'], BIRU), 'kancil2': W_('kancil', '#f5dcb8', '#f28b9a', ['bunga', 'garis'], PUTIH),
    'beruang0': W_('beruang', '#8a5a44', '#f7e3bd', ['baju-kerja'], HIJAU), 'beruang1': W_('beruang', '#e8b65c', '#6fb3ee', ['syal'], '#f29c2e'), 'beruang2': W_('beruang', '#6b6480', '#ffcf70', ['kemeja'], MERAH, moncong='#d9d2e4', dalam='#d9d2e4'),
    'berang0': W_('berang', '#b0744c', '#ffe0a6', ['caping', 'baju-kerja'], KAYU2, topi=.1), 'berang1': W_('berang', '#6e4636', '#b9e0c2', ['kemeja', 'kacamata'], KAYU2), 'berang2': W_('berang', '#d9b48c', '#8c9be0', ['topi'], NAVI, topi=.06),
    'tikus0': W_('tikus', '#b9bfd0', '#ff9d8a', ['garis'], PUTIH), 'tikus1': W_('tikus', '#a8785a', '#9ad0f0', ['syal'], KUNING), 'tikus2': W_('tikus', '#fff6f0', '#7fbf8e', ['kemeja', 'tas'], KUNING),
    'samaran': W_('kucing', '#ffb765', '#a9d3f5', ['garis', 'bando-kelinci'], PUTIH, **G('#e0843c')),
    'sekar': W_('kelinci', '#f3d6bd', '#e58fa5', ['selendang'], '#8c6cc8'),
    'kakek': W_('berang', '#b8b0ac', '#c98a50', ['kemeja', 'kacamata', 'caping'], KUNING, topi=.1),
    'bubu': dict(bulu='#fffcf7', tangan='#3a2530', telinga='bulat', luar='#3a2530', dalam='#3a2530', atas=NAVI, kaki=NAVI2, sepatu='#3a2530', manset=EMAS, topi=.07, motif=['penjaga']),
    'nenek': dict(bulu='#fffcf7', tangan='#6d6070', telinga='bulat', luar='#6d6070', dalam='#6d6070', atas='#d98fa8', kaki='#a86b86', motif=['kacamata', 'selendang', 'sanggul'], aksen='#8ed0b8', ubun='#d8d3dd'),
}
# Kembaran untuk foto palsu: hanya satu tanda di kepala yang berbeda.
def ubah(n, tambah=(), buang=(), **k): q = dict(WARGA[n], **k); q['motif'] = [m for m in q['motif'] if m not in buang] + list(tambah); q['baju'] = lambda P: pakaian(P, q); return q
KEMBAR = {
    'kelinci0': ubah('kelinci0', ['tahi']), 'kelinci1': ubah('kelinci1', ['kacamata']), 'kelinci2': ubah('kelinci2', sisi=-1), 'kucing0': ubah('kucing0', jumlah_belang=(-.06, .06)), 'kucing1': ubah('kucing1', ['tahi']), 'kucing2': ubah('kucing2', buang=['kacamata']),
    'kancil0': ubah('kancil0', ['tahi'], letak=-.22), 'kancil1': ubah('kancil1', ['plester']), 'kancil2': ubah('kancil2', aksen=KUNING), 'beruang0': ubah('beruang0', ['plester']), 'beruang1': ubah('beruang1', ['tahi']), 'beruang2': ubah('beruang2', ['kacamata']),
    'berang0': ubah('berang0', buang=['gigi']), 'berang1': ubah('berang1', buang=['kacamata']), 'berang2': ubah('berang2', aksen=HIJAU2), 'tikus0': ubah('tikus0', ['tahi'], letak=-.22), 'tikus1': ubah('tikus1', ['plester']), 'tikus2': ubah('tikus2', ['kacamata']),
}
WARGA['bubu-pengantin'] = dict(bulu='#fffcf7', tangan='#3a2530', telinga='bulat', luar='#3a2530', dalam='#3a2530', atas='#ffffff', kaki='#ffe9ef', sepatu='#3a2530', manset='#ffc9d6', motif=['bunga', 'selendang'], aksen='#ffc9d6')
WARGA['titi'] = W_('kancil', '#f0b27e', '#ffe08a', ['baju-kerja', 'bunga'], '#e8607a')
for n in ('bubu', 'nenek', 'bubu-pengantin'): q = WARGA[n]; q['baju'] = (lambda q: lambda P: pakaian(P, q))(q)
HANYA = {'dudu': None, 'senin': A.WARGA['senin'], 'gembul': A.WARGA['gembul'], 'bubu-lama': None}
SEMUA = list(WARGA) + list(HANYA) + [n + 'b' for n in KEMBAR]

def rakit(n):
    H.fit_now = ''
    if n == 'dudu': H.fit_now = 'barista'; P = H.build('dudu', 'barista')
    elif n == 'bubu-lama': H.fit_now = 'berry'; P = H.build('bubu', 'berry')
    else: P = A.buat(WARGA.get(n) or HANYA.get(n) or KEMBAR[n[:-1]])
    a = P['alis'] = empty('alis', P['head'])
    for e in (-1, 1): tube('#35201f', a, [on_head(e * .4, .1, .02), on_head(e * .29, .155, .025), on_head(e * .18, .185, .02)], .022, line=0)
    return P

def warga(n):
    sc = H.stage(); P = rakit(n); r = sc.render; r.resolution_x, r.resolution_y = 500 * HD, 550 * HD; sc.camera.data.ortho_scale = 3.2; sc.camera.location.z += .16
    for nama, anim, ph, yaw in () if n[:-1] in KEMBAR and n not in WARGA else (('diam', 'idle', .2, 8), ('kedip', 'idle', .62, 8), ('senang', 'hug', .3, 4), ('sedih', 'idle', .2, 8)):
        H.pose(P, anim, ph, yaw); H.show(P['alis'], nama == 'sedih')
        if nama == 'sedih': P['head'].rotation_euler[0] = .16
        r.filepath = os.path.join(OUT, f'{n}-{nama}.png'); bpy.ops.render.render(write_still=True)
    # pasfoto: menghadap lurus, hanya kepala dan bahu
    H.pose(P, 'idle', .2, 0); H.show(P['alis'], False); c = sc.camera; c.data.ortho_scale = 2.45; r.resolution_x = r.resolution_y = 300 * HD; c.location.z += .5
    r.filepath = os.path.join(OUT, f'{n}-foto.png'); bpy.ops.render.render(write_still=True)

# ================= tempat =================
def gerbang(p, x=0, y=0, k=1.):
    o = empty('g', p, (x, y, 0)); o.scale = (k,) * 3
    for e in (-1, 1):
        box(BATU, o, (e * 1.75, 0, 1.45), (1.15, 1.0, 2.9), r=.08); box(BATU2, o, (e * 1.75, 0, 2.95), (1.4, 1.2, .22), r=.05); lathe(MERAH, o, [(0, 1.2), (.1, 1.05), (.78, .1), (.8, 0), (0, 0)], loc=(e * 1.75, 0, 3.06), sy=.85); ball(EMAS, o, (e * 1.75, 0, 4.3), .11, line=.02)
        jendela(o, e * 1.75, 1.9, .42, .6, y=-.5); [box(BATU2, o, (e * 1.75 + dx, -.5, z), (.3, .04, .13), r=.02, line=0) for dx, z in ((-.3, .5), (.25, .85), (-.2, 1.25), (.3, 2.6))]
    box(BATU, o, (0, 0, 2.62), (2.5, .8, .5), r=.06); box(KAYU2, o, (0, -.45, 2.62), (1.9, .1, .36), r=.04); [ball(EMAS, o, (e * .8, -.52, 2.62), .045, line=0) for e in (-1, 1)]
    ball(KRIM, o, (0, -.52, 2.58), (.1, .03, .08), line=0); [ball(KRIM, o, (dx, -.52, 2.58 + dz), (.036, .03, .042), line=0) for dx, dz in ((-.12, .06), (-.045, .12), (.045, .12), (.12, .06))]
    for e in (-1, 1): box(KAYU, o, (e * 1.32, -.4, 1.1), (.5, .1, 2.1), r=.04, rot=(0, 0, e * .5)); [tube(KAYU3, o, [(e * 1.1, -.5 + e * 0, z), (e * 1.5, -.35, z)], .03, line=0) for z in (.5, 1.7)]

def tembok(p, x0, x1, y=.2):
    n = max(1, round((x1 - x0) / 1.1)); d = (x1 - x0) / n
    box(BATU, p, ((x0 + x1) / 2, y, .75), (x1 - x0, .5, 1.5), r=.05)
    for i in range(n): box(BATU, p, (x0 + d * (i + .5), y, 1.62), (.6, .5, .36), r=.05); box(BATU2, p, (x0 + d * (i + .3 + .4 * (i % 2)), y - .26, .5 + .4 * (i % 3) / 1.5), (.34, .03, .14), r=.02, line=0)

def di(f, p, x, y, k=1., z=0): o = empty('o', p, (x, y, z)); o.scale = (k,) * 3; f(o)
def tanah(p, lebar, jauh=6): box(RUMPUT, p, (0, jauh / 2 - 1, -.5), (lebar, jauh, .98), r=.02, line=0); box(TANAH, p, (0, -1.6, -.5), (lebar, 2.4, 1.0), r=.02, line=0)

def s_jalan(p):  # pita antrean di bagian atas layar
    tanah(p, 80, 8); tembok(p, -34, 21.2, 1.4); tembok(p, 25.6, 36, 1.4); gerbang(p, 23.4, 1.2, .86)
    for i in range(9): di(pohon if i % 2 else cemara, p, -29 + i * 6.1, .7, .82); di(semak, p, -26 + i * 5.6, .5, .7)
    for i, x in enumerate([-28 + i * 6 for i in range(9)] + [28.4]): di(BENDA[f'toko{i % 3}'][0], p, x, 3.4, .8, .35)
    for x in (-23, -10.5, 2, 16): di(lampu, p, x, -.3, .75)

def s_judul(p):
    tanah(p, 40, 12); tembok(p, -14, -2.4, .4); tembok(p, 2.4, 14, .4); gerbang(p, 0, 0, 1.12)
    for x, f, y in ((-7.2, 'toko0', 3), (-3.4, 'toko1', 3.4), (3.4, 'toko2', 3.4), (7.2, 'toko1', 3)): di(BENDA[f][0], p, x, y, 1, .3)
    for x in (-6, 6.1): di(pohon, p, x, -.3, 1.0)
    for x in (-4.1, 4.3, -7.6, 7.7): di(semak, p, x, -.5, .8)
    for x in (-3, 3): di(lampu, p, x, -1.0, .8)

def s_loket(p):  # pemandangan di belakang pengunjung
    tanah(p, 20, 8); tembok(p, -8, 8, 1.2)
    di(cemara, p, -1.7, .4, .95); di(pohon, p, 1.75, .4, .9); di(semak, p, 0, .2, .9); di(BENDA['toko0'][0], p, -1.2, 3.4, 1, .6); di(BENDA['toko2'][0], p, 2.4, 3.4, .95, .6)

def konter(p):
    box(KAYU, p, (0, 0, .5), (4.5, .5, 1.0), r=.04); box(KAYU2, p, (0, -.1, 1.03), (4.7, .8, .16), r=.05)
    for i in range(6): box('#d79a60', p, (-1.85 + i * .74, -.26, .47), (.62, .05, .76), r=.03, line=.018)
def bingkai(p):
    for e in (-1, 1): box(KAYU2, p, (e * 2.16, 0, 1.6), (.2, .3, 3.4), r=.04)
    for i in range(9): box([MERAH, KRIM][i % 2], p, (-1.92 + i * .48, -.1, 3.12), (.48, .4, .38), r=.05, line=.02); ball([MERAH, KRIM][i % 2], p, (-1.92 + i * .48, -.1, 2.93), (.24, .2, .15), line=.02)
def meja_kerja(p):
    for i in range(7): box(['#b98a66', '#b3835f', '#bd8f6b'][i % 3], p, ((i % 2) * .4 - .2, 0, .32 + i * .64), (9.6, .2, .63), r=.015, line=.006)
def s_rumah(p):
    box('#f6d9b8', p, (0, 1.5, 2), (14, .1, 8), r=.01, line=0); box('#e9bf98', p, (0, 1.42, .55), (14, .1, 1.1), r=.02); box('#b3835f', p, (0, 0, -.5), (14, 4, 1), r=.02, line=0)
    box(KAYU2, p, (-2.6, 1.36, 2.5), (1.84, .08, 1.64), r=.03, line=.02); box('#33406e', p, (-2.6, 1.3, 2.5), (1.6, .02, 1.4), r=.02, line=0); ball('#fff0b8', p, (-2.3, 1.2, 2.75), (.2, .03, .2), line=0)
    for x, z in ((-3.1, 2.8), (-2.9, 2.2), (-2.2, 2.2)): ball(PUTIH, p, (x, 1.2, z), .03, line=0)
    for i in range(3): box([MERAH, HIJAU, KUNING][i], p, (2.1 + i * .3, 1.2, 2.55), (.22, .3, .55 + i * .08), r=.02, line=.02)
    box(KAYU2, p, (2.6, 1.2, 2.2), (1.9, .5, .12), r=.03); lathe(MERAH2, p, [(0, .02), (1.9, .02), (1.95, 0), (1.9, -.02)], loc=(0, -.3, .03), sy=.42, line=.02)
    di(lampu_meja, p, 3.6, .7)
def lampu_meja(p): box(KAYU, p, (0, 0, .5), (.9, .7, 1.0), r=.05); tube(KAYU3, p, [(0, 0, 1), (0, 0, 1.5)], .05); lathe(KUNING, p, [(.2, 2.0), (.42, 1.45), (.4, 1.43), (.18, 1.98)], sy=1)

# ================= benda =================
def cap(col, gelap):
    def f(p): lathe(KAYU, p, [(0, 1.35), (.17, 1.3), (.22, 1.13), (.15, .95), (.1, .75), (.13, .5), (.3, .42), (0, .42)], sy=1); box(col, p, (0, 0, .28), (1.15, .6, .32), r=.06); box(gelap, p, (0, 0, .07), (1.05, .52, .12), r=.03)
    return f
def telapak(p, c, tiga=False, arah=1): ball(c, p, (0, 0, -.1 * arah), (.25, .03, .2), line=0); [ball(c, p, (x, 0, z * arah), (.085, .03, .105), line=0) for x, z in (((-.24, .16), (0, .27), (.24, .16)) if tiga else ((-.29, .1), (-.11, .24), (.11, .24), (.29, .1)))]
def segel(isi):
    def f(q):
        c = '#b8325a'; p = empty('s', q, (0, 0, .75)); r = lambda R, w: tube(c, p, [(math.cos(a) * R, 0, math.sin(a) * R) for a in [i / 40 * H.TAU for i in range(41)]], w, line=0)
        r(.66, .04)
        if isi != 'satu': r(.54, .016)
        telapak(p, c, tiga=isi == 'tiga', arah=-1 if isi == 'balik' else 1)
    return f
def lambang(warna, isi):  # perisai bulat dengan satu benda khas negaranya
    def f(q):
        p = empty('l', q, (0, 0, .75)); ball(EMAS, p, (0, .06, 0), (.7, .05, .7), line=.03); ball(warna, p, (0, .02, 0), (.59, .05, .59), line=.016); isi(p)
    return f
D = -.09  # letak benda di depan perisai
def l_pohon(p): box(KAYU2, p, (0, D, -.33), (.12, .06, .22), r=.02, line=.014); [plate(HIJAU2, p, [(-w, z), (w, z), (0, z + .3)], .05, (0, D, 0), line=.016) for w, z in ((.38, -.26), (.3, -.06), (.21, .13))]
def l_bambu(p): [box('#7cc24e', p, (x, D, z), (.15, .07, .3), r=.035, line=.016) for x, zs in ((-.17, (-.3, 0, .28)), (.12, (-.32, -.02))) for z in zs]; [ball('#4f9a3c', p, (x, D - .03, z), (.17, .03, .06), rot=(0, r, 0), line=.014) for x, z, r in ((.2, .24, -.5), (.33, .1, .3), (.02, .36, -.3))]
def l_kelapa(p): tube(KAYU2, p, [(-.05, D, -.44), (.02, D, -.15), (0, D, .08)], .055, line=.016); [ball('#4f9a3c', p, (math.cos(a) * .22, D - .03, .14 + math.sin(a) * .15), (.25, .03, .07), rot=(0, -a, 0), line=.014) for a in (.1, .9, 2.2, 3.05)]; [ball(KAYU3, p, (x, D - .06, .05), .075, line=.014) for x in (-.08, .08)]
def l_teh(p): o = empty('d', p, (0, D, 0)); lathe(PUTIH, o, [(0, -.3), (.2, -.28), (.32, .02), (.34, .06), (0, .04)], sy=.3, line=.02); tube(PUTIH, o, [(.3, 0, .0), (.46, 0, -.03), (.43, 0, -.17), (.24, 0, -.18)], .035, line=.014); [ball('#4f9a3c', o, (x, -.05, .24), (.08, .03, .17), rot=(0, r, 0), line=.014) for x, r in ((-.09, -.45), (.09, .45))]
def l_sawah(p): [tube(KAYU2, p, [(x * .3, D, -.42), (x, D, .3)], .02, line=0) for x in (-.22, 0, .22)]; [ball('#c98a1e', p, (x + e * .055, D - .03, z), (.05, .03, .085), rot=(0, e * .5, 0), line=.012) for x in (-.2, 0, .2) for z in (.02, .15, .28) for e in (-1, 1)]
def l_mutiara(p): [ball('#ffb3c4', p, (math.cos(a) * .2, D + .02, -.12 + math.sin(a) * .22), (.13, .04, .27), rot=(0, math.pi / 2 - a, 0), line=.016) for a in (.35, .96, 1.57, 2.18, 2.79)]; ball(PUTIH, p, (0, D - .1, -.12), .15, line=.02)
def e_cincin(q):
    p = empty('c', q, (0, 0, .62)); tube(EMAS, p, [(math.cos(a) * .46, 0, math.sin(a) * .46) for a in [math.pi / 2 + i / 32 * H.TAU for i in range(33)]], .085, line=.03)
    lathe('#bfe6f7', p, [(0, .5), (.12, .62), (.24, .78), (.17, .9), (0, .9)], sy=.8, line=.026); [tube(PUTIH, p, [(math.cos(a) * .42, -.05, .78 + math.sin(a) * .34), (math.cos(a) * .56, -.05, .78 + math.sin(a) * .48)], .02, line=0) for a in (.5, 1.1, 2.04, 2.64)]
def cangkir(p, x, uap):
    o = empty('g', p, (x, 0, 0)); lathe(PUTIH, o, [(0, .02), (.3, .02), (.36, .1), (.4, .62), (.35, .62), (.34, .54), (0, .54)], sy=.9, line=.028); ball('#6b3f2a', o, (0, 0, .565), (.335, .3, .03), line=0); tube(PUTIH, o, [(.38, 0, .5), (.58, 0, .46), (.58, 0, .24), (.36, 0, .18)], .055, line=.022); plate(MERAH, o, HEART(.1), .03, (0, -.37, .32), line=.012)
    if uap: [tube('#ffffff', o, [(d + math.sin(z * 9) * .045, -.1, .72 + z) for z in [i * .05 for i in range(10)]], .026, line=.01) for d in (-.13, .05, .2)]
def e_cangkir(p): cangkir(p, -.62, True); cangkir(p, .5, False)
def e_rumah_baru(p):
    box(KRIM, p, (0, 0, .85), (2.5, 1.2, 1.7), r=.05); plate(MERAH, p, [(-1.55, 0), (1.55, 0), (0, 1.05)], 1.35, (0, 0, 1.66)); box(KAYU2, p, (.82, -.62, .6), (.5, .06, 1.2), r=.04, line=.024); ball(EMAS, p, (.98, -.68, .6), .045, line=.01)
    box(PUTIH, p, (-.38, -.62, .95), (1.35, .08, 1.1), r=.04, line=.026); box(KACA2, p, (-.38, -.67, .95), (1.2, .02, .95), r=.03, line=0); box(PUTIH, p, (-.38, -.69, .95), (.06, .03, .95), r=.01, line=0); box(PUTIH, p, (-.38, -.69, .95), (1.2, .03, .06), r=.01, line=0)
    [ball(c, p, (-.95 + i * .23, -.78, .34), .1, line=.014) for i, c in enumerate((MERAH, KUNING, '#ffb3c4', PUTIH, MERAH, KUNING))]; box(KAYU, p, (-.38, -.72, .24), (1.45, .2, .14), r=.03, line=.02)
def e_pos(q):
    p = empty('k', q, (0, 0, .62)); p.rotation_euler = (0, .1, 0); box(PUTIH, p, (0, 0, 0), (1.6, .05, 1.1), r=.03); box('#bfe6f7', p, (0, -.04, .16), (1.42, .02, .6), r=.02, line=0); box('#5b9bd8', p, (0, -.045, -.28), (1.42, .02, .36), r=.02, line=0); ball(KUNING, p, (.42, -.06, .24), (.13, .02, .13), line=0)
    [box([MERAH, KRIM][i % 2], p, (-.52 + i * .14, -.075, .06), (.14, .03, .12), r=.02, line=.008) for i in range(5)]; box(KAYU, p, (-.24, -.075, -.16), (.66, .03, .2), r=.02, line=.012); [box(KAYU2, p, (x, -.07, -.05), (.04, .02, .22), r=.01, line=0) for x in (-.54, .06)]
def i_gerigi(q): p = empty('g', q, (0, 0, .75)); [box(ABU2, p, (math.sin(a) * .5, 0, math.cos(a) * .5), (.24, .22, .3), r=.05, rot=(0, a, 0), line=.03) for a in [i / 8 * H.TAU for i in range(8)]]; ball(ABU2, p, (0, -.02, 0), (.5, .14, .5), line=.03); ball(KRIM, p, (0, -.14, 0), (.2, .06, .2), line=.024)
def i_piala(p): lathe(KAYU2, p, [(0, .2), (.34, .2), (.38, .02), (0, .02)], sy=.8); lathe(EMAS, p, [(0, .5), (.08, .48), (.08, .3), (.2, .2), (0, .2)], sy=1); lathe(EMAS, p, [(0, .46), (.2, .5), (.4, .78), (.46, 1.28), (.4, 1.28), (0, 1.2)], sy=.8); [tube(EMAS, p, [(e * .42, 0, 1.18), (e * .7, 0, 1.12), (e * .66, 0, .82), (e * .34, 0, .74)], .05) for e in (-1, 1)]; plate('#ffffff', p, STAR(.17), .03, (0, -.38, .95), line=.014)
def i_gembok(p): tube(ABU2, p, [(math.cos(a) * .3, 0, .78 + math.sin(a) * .34) for a in [math.pi * i / 12 for i in range(13)]], .085); [tube(ABU2, p, [(e * .3, 0, .6), (e * .3, 0, .8)], .085) for e in (-1, 1)]; box(EMAS, p, (0, 0, .36), (.95, .4, .7), r=.1); ball(GELAP, p, (0, -.21, .42), (.09, .03, .09), line=0); box(GELAP, p, (0, -.21, .28), (.07, .03, .18), r=.02, line=0)
def i_suara(mati):
    def f(q):
        p = empty('s', q, (-.12, 0, .7)); box(ABU2, p, (-.3, 0, 0), (.3, .3, .42), r=.05); plate(ABU2, p, [(-.2, -.2), (.2, -.48), (.2, .48), (-.2, .2)], .3, (0, 0, 0))
        if mati: [tube(MERAH, p, [(.36, -.1, e * .2), (.76, -.1, -e * .2)], .06) for e in (-1, 1)]
        else: [tube(EMAS, p, [(.3 + math.cos(a) * r, -.05, math.sin(a) * r) for a in [-.8 + i * .2 for i in range(9)]], .05) for r in (.22, .48)]
    return f
def i_rumah(p): box(KRIM, p, (0, 0, .4), (.95, .6, .8), r=.04); plate(MERAH, p, [(-.68, 0), (.68, 0), (0, .55)], .7, (0, 0, .78)); box(KAYU2, p, (0, -.32, .28), (.28, .05, .52), r=.03, line=.02)
def i_makan(p): lathe(BIRU, p, [(0, .1), (.28, .08), (.6, .5), (.62, .58), (0, .5)], sy=.9); ball(PUTIH, p, (0, 0, .6), (.52, .44, .22), line=.02); [ball(c, p, (x, -.2, .74), (.12, .1, .09), line=.016) for c, x in ((HIJAU, -.2), (MERAH, .05), (KUNING, .26))]
def i_obat(p): lathe('#c9793f', p, [(0, .06), (.34, .06), (.36, .12), (.36, .72), (.2, .86), (.2, .95), (0, .95)], sy=1); lathe(PUTIH, p, [(0, 1.18), (.24, 1.16), (.24, .94), (0, .94)], sy=1); box(PUTIH, p, (0, -.34, .42), (.5, .08, .38), r=.03, line=.016); box(MERAH, p, (0, -.4, .42), (.24, .03, .08), r=.01, line=0); box(MERAH, p, (0, -.4, .42), (.08, .03, .24), r=.01, line=0)
def i_kaca(p): o = empty('o', p, (-.1, 0, .85)); tube(KUNING, o, [(math.cos(a) * .4, 0, math.sin(a) * .4) for a in [i / 24 * H.TAU for i in range(25)]], .07); ball('#d8f0fb', o, (0, .03, 0), (.38, .02, .38), line=0); tube(KAYU2, o, [(.3, 0, -.3), (.68, 0, -.68)], .1)

# barang bawaan: tiap barang harus mudah dikenali pada ukuran kecil
def b_sayur(p): [lathe('#ff9a3c', p, [(0, .0), (.1, .12), (.2, .55), (.17, .68), (0, .72)], loc=(x, 0, 0), rot=(0, r, 0), sy=1) for x, r in ((-.32, -.25), (.32, .25), (0, 0))]; [ball('#5aa862', p, (x + d, 0, .86), (.07, .06, .2), rot=(0, d * 4, 0), line=.018) for x in (-.5, 0, .5) for d in (-.07, .07)]
def b_keranjang(p):
    lathe('#d9a35c', p, [(0, .02), (.42, .02), (.56, .5), (.6, .52), (.58, .6), (0, .56)], sy=.9); [tube('#a8733a', p, [(math.sin(a) * (.45 + z * .22), -math.cos(a) * (.45 + z * .22) * .9, z) for a in [-1.3 + i * .26 for i in range(11)]], .018, line=0) for z in (.14, .28, .42)]
    tube('#a8733a', p, [(math.cos(a) * .52, 0, .56 + math.sin(a) * .5) for a in [math.pi * i / 12 for i in range(13)]], .05)
def b_kain(p): [box(c, p, (0, 0, .13 + i * .25), (1.15 - i * .1, .7, .24), r=.1) for i, c in enumerate((BIRU, MERAH, KUNING))]; box(PUTIH, p, (0, -.36, .38), (.16, .03, .74), r=.01, line=0)
def b_buku(p): [box(c, p, (x, 0, z), (1.0, .7, .2), r=.03) or box(PUTIH, p, (x + .06, -.34, z), (.9, .06, .1), r=.01, line=0) for c, x, z in ((HIJAU, 0, .11), ('#8c6cc8', .06, .33), (MERAH, -.04, .55))]
def b_madu(p): lathe('#f2a62b', p, [(0, .02), (.38, .02), (.46, .15), (.46, .6), (.36, .74), (0, .74)], sy=1); lathe(KRIM, p, [(0, .98), (.4, .96), (.42, .76), (0, .74)], sy=1); box(PUTIH, p, (0, -.45, .38), (.5, .06, .3), r=.03, line=.014); plate('#f2a62b', p, HEART(.09), .03, (0, -.5, .37), line=0)
def b_mainan(p): box(MERAH, p, (0, 0, .42), (1.1, .5, .36), r=.08); box(BIRU, p, (-.22, 0, .74), (.5, .46, .36), r=.08); box('#d8f0fb', p, (-.22, -.24, .76), (.28, .03, .2), r=.02, line=0); [lathe(GELAP, p, [(0, .06), (.2, .06), (.2, -.06), (0, -.06)], loc=(x, -.28, .2), rot=(math.pi / 2, 0, 0), sy=1) or ball(KUNING, p, (x, -.36, .2), .07, line=0) for x in (-.32, .32)]
def b_petasan(p):
    for x in (-.32, 0, .32): lathe(MERAH, p, [(0, .02), (.15, .02), (.15, .78), (0, .78)], loc=(x, 0, 0), sy=1); tube(GELAP, p, [(x, 0, .78), (x + .04, 0, .95), (0, 0, 1.08)], .02, line=0)
    box(KUNING, p, (0, -.05, .4), (1.0, .32, .16), r=.02, line=.02); plate('#ff9a3c', p, STAR(.17), .04, (0, -.05, 1.18), line=.02)
def gerobak(p): A.gerobak_belakang(p); A.gerobak_depan(p); A.gerobak_atap(p)

# nama: (pembuat, lebar, tinggi, jarak tanah ke tepi bawah, piksel per satuan, kemiringan kamera)
TEMPAT = {
    's-jalan': (s_jalan, 60.38, 5.0, .95, 42, 14), 's-judul': (s_judul, 14.22, 8.0, 1.62, 180, 14), 's-loket': (s_loket, 5.6, 7.42, 2.2, 160, 10), 's-rumah': (s_rumah, 10.7, 6.0, .75, 240, 9),
    'konter': (konter, 4.3, 1.15, 0, 200, 0), 'bingkai': (bingkai, 4.3, .62, -2.75, 200, 0), 'meja': (meja_kerja, 8.5, 4.4, 0, 200, 0),
    'b-sayur': (b_sayur, 1.45, 1.25, .1, 110, 11), 'b-keranjang': (b_keranjang, 1.4, 1.3, .1, 110, 11), 'b-kain': (b_kain, 1.35, 1.0, .12, 110, 11), 'b-buku': (b_buku, 1.3, .95, .12, 110, 11), 'b-madu': (b_madu, 1.1, 1.2, .12, 110, 11), 'b-mainan': (b_mainan, 1.35, 1.15, .1, 110, 11), 'b-petasan': (b_petasan, 1.2, 1.5, .08, 110, 11),
    'b-payung': (A.e_payung, 1.7, 1.55, .08, 100, 11), 'b-kopi': (A.b_kopi, 1.35, 1.3, .15, 110, 11), 'b-teko': (A.teko, 1.2, .85, .12, 120, 11), 'gerobak': (gerobak, 5.4, 4.6, .3, 120, 11),
    'cap-izin': (cap(HIJAU, HIJAU2), 1.35, 1.5, .06, 150, 11), 'cap-tolak': (cap(MERAH, MERAH2), 1.35, 1.5, .06, 150, 11),
    'segel-telapak': (segel('telapak'), 1.5, 1.5, 0, 150, 0), 'segel-tiga': (segel('tiga'), 1.5, 1.5, 0, 150, 0), 'segel-balik': (segel('balik'), 1.5, 1.5, 0, 150, 0), 'segel-satu': (segel('satu'), 1.5, 1.5, 0, 150, 0),
    **{f'lambang-{i}': (lambang(w, f), 1.5, 1.5, 0, 150, 0) for i, (w, f) in enumerate((('#f3e3c0', l_pohon), ('#fff0b8', l_bambu), ('#bfe6f7', l_kelapa), ('#c9505f', l_teh), ('#9fd48a', l_sawah), ('#5b78b8', l_mutiara)))},
    'e-cincin': (e_cincin, 1.7, 1.9, .06, 260, 0), 'e-cangkir': (e_cangkir, 2.5, 1.5, .1, 230, 11), 'e-rumah': (e_rumah_baru, 3.4, 2.95, .12, 200, 8), 'e-pos': (e_pos, 1.9, 1.4, .02, 300, 0),
    'i-gerigi': (i_gerigi, 1.5, 1.5, 0, 110, 0), 'i-piala': (i_piala, 1.6, 1.5, .08, 110, 8), 'i-gembok': (i_gembok, 1.2, 1.35, .08, 110, 8), 'i-suara': (i_suara(False), 1.5, 1.4, 0, 110, 0), 'i-suara-mati': (i_suara(True), 1.5, 1.4, 0, 110, 0), 'awan': (A.awan, 3.0, 1.35, .1, 140, 0),
    'i-rumah': (i_rumah, 1.5, 1.5, .08, 110, 11), 'i-makan': (i_makan, 1.4, 1.1, .1, 110, 11), 'i-obat': (i_obat, 1.0, 1.35, .08, 110, 11), 'i-kaca': (i_kaca, 1.4, 1.4, 0, 110, 0), 'i-koin': (A.i_koin, 1.15, 1.15, .06, 110, 11),
}
def tempat(n):
    f, w, h, b, ppu, el = TEMPAT[n]; ppu *= 1.5; sc = H.stage(); e = math.radians(el); cam = sc.camera; f(empty('root', None))
    sc.render.resolution_x, sc.render.resolution_y = round(w * ppu), round(h * ppu); cam.data.ortho_scale = max(w, h)
    t = Vector((0, math.sin(e), math.cos(e))) * (h / 2 - b); cam.location = t + Vector((0, -math.cos(e), math.sin(e))) * 40; cam.data.clip_end = 200; cam.rotation_euler = (math.pi / 2 - e, 0, 0)
    sc.render.filepath = os.path.join(OUT, f'{n}.png'); bpy.ops.render.render(write_still=True)
