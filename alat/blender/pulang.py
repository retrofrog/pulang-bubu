"""Semua gambar Pulang, Bubu. Bahan, cahaya, garis tepi, dan kameranya sama dengan Gerbang Bubu dan Kopi Bubu.

blender -b --factory-startup -P alat/blender/pulang.py -- FOLDER_HASIL [nama ...]
Tanpa nama, semua gambar dirender. heroes.py, aset.py, dan gerbang.py adalah salinan dari gerbang-bubu.
"""
import bpy, math, os, sys
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gerbang import *
import gerbang as G
AIR, AIR2, AIR3 = '#6fb3d8', '#9ccfe8', '#a88f6a'
LING = lambda r, n=32, a0=0: [(math.cos(a) * r, 0, math.sin(a) * r) for a in [a0 + i / n * H.TAU for i in range(n + 1)]]

# ================= tokoh =================
def jas(P, q):
    t = P['torso']; c = q['jas']
    for e in (-1, 1): plate(c, t, [(0, -.3), (e * .1, -.3), (e * .2, .1), (e * .15, .26), (e * .08, .22), (0, -.06)], .04, (0, -.385, .03), (-.1, 0, 0), line=.016)
    kerah(t)
    if q.get('selempang'):
        tube(MERAH, t, [H.on_body(-.75, .33, .03), H.on_body(-.35, .16, .05), H.on_body(.05, -.03, .055), H.on_body(.6, -.24, .03)], .062, line=.016); plate(EMAS, t, H.STAR(.095), .03, (.05, -.46, -.03), (-.05, 0, 0), line=.014)
    if q.get('dasi'): plate(q['dasi'], t, [(-.045, .2), (.045, .2), (.075, -.12), (0, -.2), (-.075, -.12)], .03, (0, -.42, .06), (-.09, 0, 0), line=.016)
def jas_dokter(P, q):
    jas(P, q); t = P['torso']
    tube(GELAP, t, [(-.2, -.3, .32), (-.17, -.42, .12), (0, -.47, -.02), (.17, -.42, .12), (.2, -.3, .32)], .018, line=0); ball(ABU2, t, (0, -.48, -.06), (.05, .03, .05), line=.012); kacamata(P, GELAP)
def tahanan(P, q): [H.band('#8a93a8', P, z, z + .06, .013) for z in (-.3, -.14, .02)]; kerah(P['torso'])
def kardigan(P, q):
    t = P['torso']; lathe(KRIM, t, [(.3, .4), (.41, .36), (.43, .28), (.37, .21), (.28, .21)], sy=.9); tube(KRIM, t, [H.on_body(0, z, .02) for z in (.25, .05, -.15, -.34)], .03, line=.01); [ball(KAYU2, t, H.on_body(.02, z, .05), (.03, .02, .03), line=0) for z in (.1, -.05, -.2)]
def tua(P, q): kardigan(P, q); kacamata(P, GELAP); [ball('#efe6dc', P['head'], on_head(e * .29, .15, .0), (.1, .03, .035), line=0) for e in (-1, 1)]
def hitam(P, q):
    t = P['torso']; lathe(PUTIH, t, [(.3, .39), (.4, .35), (.41, .29), (.36, .24), (.28, .24)], sy=.9, line=.016); lathe(q['atas'], t, [(.4, .0), (.46, -.14), (.52, -.3)], sy=.88)
PANDA = dict(bulu='#fffcf7', tangan='#3a2530', telinga='bulat', luar='#3a2530', dalam='#3a2530', sepatu='#3a2530')
DUDU = dict(bulu='#cf9870', telinga='bulat', dalam='#5b3026', pipi='#f8b45c', hidung='#5b3026')
def O(f, dasar, **k): q = dict(dasar, **k); q['baju'] = lambda P: f(P, q); return q
MASSA = ('kelinci1', 'kucing1', 'beruang1', 'tikus0', 'berang0', 'kancil0')  # kerumunan di alun-alun, tampak dari belakang
ORANG = {
    'walikota': O(jas, PANDA, atas='#b8325a', jas='#9a2548', kaki='#5e2140', selempang=1, manset=EMAS),
    'bubu-rumah': O(kardigan, PANDA, atas='#e58fa5', kaki='#8c6cc8'),
    'bubu-hitam': O(hitam, PANDA, atas='#3d3a52', kaki='#3d3a52'),
    'bubu-tahanan': O(tahanan, PANDA, atas='#dfe3ee', kaki='#8a93a8'),
    'dudu-jas': O(jas, DUDU, atas='#3f5a94', jas='#2f4270', kaki='#2f4270', sepatu=GELAP, dasi=MERAH),
    'dudu-rumah': O(kardigan, DUDU, atas='#5b9b7e', kaki='#a86b3e'),
    'dudu-tua': O(tua, dict(DUDU, bulu='#cdb5a2', dalam='#8a6f66'), atas='#5b9b7e', kaki='#a86b3e'),
    'dudu-tahanan': O(tahanan, DUDU, atas='#dfe3ee', kaki='#8a93a8'),
    'dudu-sakit': ('dudu', 'pyj'),
    'dudu': ('dudu', 'barista'),
    'bubu-lama': ('bubu', 'berry'),
    'senin': A.WARGA['senin'],
    'keuangan': O(jas, dict(bulu='#8a5a44', moncong='#ecc49a', telinga='bulat', dalam='#ecc49a', pipi='#f59a7a'), atas='#4a5a86', jas='#35426a', kaki='#35426a', sepatu=GELAP, dasi=KUNING),
    'dokter': O(jas_dokter, dict(bulu='#aab3c6', moncong='#f3f5fa', telinga='kucing'), atas=PUTIH, jas='#eef3fa', kaki='#5b9bb8', sepatu=GELAP, manset='#bfe6f7'),
    'sekar': G.WARGA['sekar'], 'kakek': G.WARGA['kakek'],
    **{n: G.WARGA[n] for n in MASSA},
    'kiki-besar': G.W_('kelinci', '#fbe6d2', '#6fa58c', ['bunga', 'kemeja'], MERAH),
    'kiki': G.W_('kelinci', '#fbe6d2', '#ffd042', ['bunga'], MERAH),
}
MENANGIS = ('walikota', 'bubu-rumah', 'bubu-hitam', 'bubu-tahanan', 'kiki-besar', 'sekar')
def tokoh(n):
    sc = H.stage(); q = ORANG[n]
    if isinstance(q, tuple): H.fit_now = q[1]; P = H.build(*q)
    else: H.fit_now = ''; P = A.buat(q)
    a = P['alis'] = empty('alis', P['head'])
    for e in (-1, 1): tube('#35201f', a, [on_head(e * .4, .1, .02), on_head(e * .29, .155, .025), on_head(e * .18, .185, .02)], .022, line=0)
    m = P['tidur'] = empty('tidur', P['head'])  # kelopak mata yang terpejam
    for e in (-1, 1): o = empty('mt', m, on_head(e * .29, -.03, .02)); o.rotation_euler = face_rot(e * .29, -.03); tube('#35201f', o, [(-.085, 0, .025), (-.045, -.008, -.02), (0, -.01, -.035), (.045, -.008, -.02), (.085, 0, .025)], .019, line=0)
    tg = P['tangis'] = empty('tangis', P['head'])  # air mata
    for e in (-1, 1): [ball('#8fd0f5', tg, on_head(e * x, z, .03), (u, .03, u * 1.35), line=.012) for x, z, u in ((.31, -.15, .045), (.36, -.27, .055))]
    def tidur(ya):
        for e in m.children: H.show(e, ya)
        if ya: [H.show(P['eye' + k], False) for k in 'LR']
    r = sc.render; r.resolution_x, r.resolution_y = 1000, 1100; sc.camera.data.ortho_scale = 3.2; sc.camera.location.z += .16
    if n in MASSA: H.pose(P, 'idle', .2, 176); H.show(P['alis'], False); tidur(False); H.show(P['tangis'], False); r.filepath = os.path.join(OUT, f'{n}-belakang.png'); bpy.ops.render.render(write_still=True); return
    for nama, anim, ph in (('diam', 'idle', .2), ('kedip', 'idle', .62), ('senang', 'hug', .3), ('sedih', 'idle', .2), ('pejam', 'idle', .62)) + ((('tangis', 'idle', .62),) if n in MENANGIS else ()):
        H.pose(P, anim, ph, 4 if nama == 'senang' else 8); H.show(P['alis'], nama in ('sedih', 'pejam', 'tangis')); tidur(nama in ('pejam', 'tangis')); [H.show(P['tangis'], nama == 'tangis')]
        if nama in ('sedih', 'pejam', 'tangis'): P['head'].rotation_euler[0] = .16
        r.filepath = os.path.join(OUT, f'{n}-{nama}.png'); bpy.ops.render.render(write_still=True)

# ================= tempat =================
def ruang(p, dinding, lis, lantai, panel=None):
    box(dinding, p, (0, 1.5, 4), (18, .1, 12), r=.01, line=0); box(lis, p, (0, 1.42, .85), (18, .1, 1.7), r=.02); box(lantai, p, (0, -.5, -.5), (18, 5, 1), r=.02, line=0); box(panel or lis, p, (0, 1.34, 1.72), (18, .12, .14), r=.03, line=.02); box(panel or lis, p, (0, 1.34, .1), (18, .12, .22), r=.03, line=.02)
def jendela_besar(p, x, z, w, h, langit, gorden=None, bingkai=PUTIH):
    box(bingkai, p, (x, 1.36, z), (w + .3, .1, h + .3), r=.04); box(langit, p, (x, 1.3, z), (w, .03, h), r=.02, line=0)
    for s in (-1, 1): box(bingkai, p, (x + s * w / 6, 1.26, z), (.08, .05, h), r=.01, line=0)
    box(bingkai, p, (x, 1.26, z + h * .1), (w, .05, .08), r=.01, line=0)
    if gorden:
        for s in (-1, 1):
            for i in range(3): box(gorden, p, (x + s * (w / 2 + .32 - i * .22), 1.1 - i * .03, z - .12), (.26, .14, h + .7), r=.08, line=.02)
        box(gorden, p, (x, 1.0, z + h / 2 + .28), (w + 1.2, .2, .4), r=.08)
# ================= adegan khusus: tokoh digambar langsung di dalam tempatnya =================
def orang(p, n, x, y, z, k, yaw, anim='idle', ph=.2, miring=0, raut=''):
    q = ORANG[n]
    if isinstance(q, tuple): H.fit_now = q[1]; P = H.build(*q)
    else: H.fit_now = ''; P = A.buat(q)
    H.pose(P, anim, ph, yaw); o = empty('orang', p, (x, y, z)); o.scale = (k,) * 3; o.rotation_euler = (0, miring, 0); P['root'].parent = o
    if raut:
        P['head'].rotation_euler[0] = .16
        for e in (-1, 1):
            tube('#35201f', P['head'], [on_head(e * .4, .1, .02), on_head(e * .29, .155, .025), on_head(e * .18, .185, .02)], .022, line=0)
            m = empty('mt', P['head'], on_head(e * .29, -.03, .02)); m.rotation_euler = face_rot(e * .29, -.03); tube('#35201f', m, [(-.085, 0, .025), (-.045, -.008, -.02), (0, -.01, -.035), (.045, -.008, -.02), (.085, 0, .025)], .019, line=0)
            if raut == 'tangis': [ball('#8fd0f5', P['head'], on_head(e * a, b, .03), (u, .03, u * 1.35), line=.012) for a, b, u in ((.31, -.15, .045), (.36, -.27, .055))]
        for k2 in 'LR': H.show(P['eye' + k2], False)
    return P
def cg_sungai(p):  # Bubu dan Dudu duduk bersandar di tepi sungai, tampak dari belakang
    s_kampung(p); ball('#fff0b8', p, (1.5, 9, 6.0), (.55, .1, .55), line=0)
    orang(p, 'bubu-lama', -1.45, -2.6, .35, 1.75, 172, miring=.1); orang(p, 'dudu', 1.3, -1.9, .35, 1.75, 188, miring=-.1)
    box(KAYU2, p, (0, -3.0, .62), (5.6, .5, .6), r=.24); [box(KAYU3, p, (x, -3.0, .2), (.4, .4, .6), r=.08) for x in (-2, 2)]
def cg_genggam(p):  # malam terakhir: Bubu tertidur di sisi Dudu
    s_kamar(p); orang(p, 'dudu-sakit', 1.35, .2, .55, 1.9, 4, ph=.62, miring=-.05, raut='pejam'); orang(p, 'bubu-rumah', -1.45, -.3, .3, 1.9, 14, ph=.62, miring=.15, raut='tangis')
    o = empty('r', p, (.5, -.9, -.2)); o.scale = (1.5, 1, 1.15); ranjang(o)
def cg_payung(p):  # pemakaman: Kiki memayungi Bubu
    s_bukit(p); orang(p, 'bubu-hitam', -1.5, -1.0, .1, 1.7, 10, ph=.62, raut='tangis'); P = orang(p, 'kiki', 1.5, -1.3, .1, 1.3, -14, raut='pejam')
    P['armL'].rotation_euler = (-.3, 2.5, 0)
    tube(KAYU3, p, [(.72, -2.0, 1.2), (.25, -1.6, 5.0)], .06); u = empty('u', p, (.2, -1.5, 4.45)); u.rotation_euler = (0, -.07, 0)
    lathe(MERAH, u, [(0, 1.35), (.9, 1.2), (1.9, .75), (2.55, .05), (2.5, 0), (1.8, .55), (0, .9)], sy=.6); [lathe(KRIM, u, [(0, .0), (.42, .02), (.3, .16), (0, .2)], loc=(x, -1.2 + abs(x) * .32, .02 + .06 * abs(x)), sy=.3, line=.02) for x in (-1.5, 0, 1.5)]; ball(EMAS, u, (0, 0, 1.45), .12, line=.02)
def cg_peluk(p, pukul=7.0, kecil=False):  # Bubu dan Dudu berpelukan
    s_makan_kecil(p) if kecil else s_makan(p, pukul); orang(p, 'bubu-rumah', -1.5, -1.5, .1, 2.1, 34, anim='hug', ph=.3, miring=.1); orang(p, 'dudu-rumah', 1.45, -1.7, .1, 2.1, -34, anim='hug', ph=.3, miring=-.1)
def cg_meja(tirta):  # meja untuk dua belas orang akhirnya penuh
    def f(p):
        s_makan(p); k = 1.12
        for i, (n, x) in enumerate((('keuangan', -5.0), ('dokter', -3.35), ('bubu-rumah', -1.65), ('dudu-rumah', .1), ('kiki', 1.7), ('sekar', 3.25))): orang(p, n, x, -.6, .75 if n != 'kiki' else .85, k * (.86 if n == 'kiki' else 1.08), (i - 2.5) * -5, anim='hug', ph=.3)
        if tirta: orang(p, 'kakek', 4.95, -.6, .75, k * 1.08, -14, anim='hug', ph=.3)
        else:
            box(KAYU2, p, (4.95, -.3, 1.9), (1.3, .2, 2.0), r=.1); o = empty('c', p, (4.95, -.55, 2.5)); o.scale = (1.1,) * 3; lathe('#eac983', o, [(0, .42), (.12, .36), (.5, .1), (.84, -.12), (.86, -.17), (.5, -.03), (0, .1)], sy=.9)
        box(KAYU, p, (0, -1.9, 1.35), (13.2, 1.6, .2), r=.06); box(KRIM, p, (0, -1.93, 1.46), (12.6, 1.6, .05), r=.02, line=.02); box(KAYU2, p, (0, -1.8, .6), (12.4, .9, 1.3), r=.04)
        for i in range(25): plate(KRIM, p, [(-.25, 0), (.25, 0), (0, -.26)], .03, (-6.05 + i * .504, -2.74, 1.46), line=.014)
        for i, c in enumerate((BIRU, MERAH, KUNING, BIRU, MERAH, KUNING, BIRU)): mangkuk(p, -5.0 + i * 1.66, z=1.49, y=-2.1, c=c, k=.72)
    return f
def bendera(p, x, y=.8):
    lathe(EMAS, p, [(0, 0), (.3, 0), (.26, .1), (0, .14)], loc=(x, y, 0), sy=1); tube(EMAS, p, [(x, y, 0), (x, y, 4.3)], .05); ball(EMAS, p, (x, y, 4.38), .11, line=.02)
    for i, c in enumerate((HIJAU, KRIM, HIJAU)): box(c, p, (x + .22 + i * .2, y - .05 - i * .02, 3.2 - i * .1), (.24, .1, 1.9), r=.05, line=.02)
def bukit(p, x, y, r, h, c): ball(c, p, (x, y, 0), (r, 2, h), line=.03)
def rumah_panggung(p, warna, atapnya, tinggi=.8):
    for x in (-.9, 0, .9): box(KAYU3, p, (x, 0, tinggi / 2), (.14, .14, tinggi), r=.03)
    box(warna, p, (0, 0, tinggi + .7), (2.3, 1.3, 1.4), r=.05); plate(atapnya, p, [(-1.6, 0), (1.6, 0), (.9, 1.05), (-.9, 1.05)], 1.6, (0, 0, tinggi + 1.35)); jendela(p, -.55, tinggi + .8, .55, .6, y=-.68, c=KACA2); o = empty('d', p, (0, -.66, tinggi)); pintu(o, .5, .55, 1.0)
    for i in range(3): box(KAYU2, p, (.5, -.85 - i * .2, tinggi - .12 - i * .24), (.7, .22, .08), r=.02, line=.02)

def s_balaikota(p):
    for x, r, h, c in ((-6, 4, 3.4, '#b9dca6'), (5.5, 5, 2.8, '#b9dca6'), (0, 6, 2.4, '#a6d193')): bukit(p, x, 7, r, h, c)
    tanah(p, 30, 12); box('#e9d3b4', p, (0, 1, -.015), (2.6, 7, .06), r=.01, line=0)
    for e in (-1, 1): box(KRIM, p, (e * 4.3, 3.2, 1.5), (4.4, 2, 3), r=.05); box(MERAH, p, (e * 4.3, 3.2, 3.1), (4.7, 2.2, .3), r=.06); [jendela(p, e * (2.95 + i * 1.3), 1.75, .62, 1.1, y=2.18) for i in range(3)]; box(BATU2, p, (e * 4.3, 2.15, .2), (4.5, .2, .4), r=.03)
    box(PUTIH, p, (0, 2.9, 1.9), (4.2, 2, 3.8), r=.05); pintu(empty('d', p, (0, 1.9, .5)), 0, 1.1, 2.0, KAYU2); plate(MERAH, p, [(-2.5, 0), (2.5, 0), (0, 1.25)], 2.2, (0, 2.7, 3.75)); ball(EMAS, p, (0, 1.5, 4.2), (.28, .08, .28), line=.02)
    box(KRIM, p, (0, 1.9, 3.62), (4.7, 1.4, .3), r=.04)
    for x in (-1.9, -1.05, 1.05, 1.9): lathe(PUTIH, p, [(0, 3.2), (.24, 3.2), (.24, 3.05), (.17, 2.95), (.19, .25), (.27, .15), (.27, 0), (0, 0)], loc=(x, 1.35, .45), sy=1)
    for i in range(3): box(BATU, p, (0, 1.0 - i * .28, .36 - i * .14), (4.8 + i * .4, .9, .16), r=.03, line=.02)
    tube(EMAS, p, [(0, 2.7, 4.9), (0, 2.7, 6.05)], .05); [box(c, p, (.52, 2.7, z), (.95, .05, .2), r=.02, line=.02) for c, z in ((HIJAU, 5.9), (KRIM, 5.7), (HIJAU, 5.5))]
    for x in (-3.4, 3.4): di(lampu, p, x, .3, .8)
    for x in (-6.4, 6.4): di(cemara, p, x, .8, 1.1)
    for x in (-5, -2.5, 2.5, 5): di(semak, p, x, .9, .7)

def s_dinas(p):  # rumah dinas: rumah dua lantai dengan pendopo dan gerbang yang terbuka
    for x, r, h, c in ((-6, 5, 3.6, '#b9dca6'), (5, 6, 4.2, '#a6d193')): bukit(p, x, 8, r, h, c)
    tanah(p, 30, 12); box('#e9d3b4', p, (0, 1, -.015), (2.2, 7, .06), r=.01, line=0)
    box('#ffeccb', p, (0, 3.2, 1.35), (7.6, 2.2, 2.7), r=.05); box('#ffeccb', p, (0, 3.4, 3.5), (5.6, 1.8, 1.7), r=.05); box(KAYU2, p, (0, 3.2, 2.72), (8.0, 2.5, .2), r=.05)
    plate('#a8583f', p, [(-3.7, 0), (3.7, 0), (2.3, 1.35), (-2.3, 1.35)], 2.4, (0, 3.3, 4.3)); [plate('#a8583f', p, [(-.9, 0), (.9, 0), (.5, .5), (-.5, .5)], 2.0, (e * 3.3, 3.2, 2.82)) for e in (-1, 1)]
    [jendela(p, x, 3.5, .7, .95, y=2.42, c=KACA2) for x in (-1.8, 0, 1.8)]; [jendela(p, e * 2.95, 1.4, .9, 1.2, y=2.02, c=KACA2) for e in (-1, 1)]
    pintu(empty('d', p, (0, 2.0, .1)), 0, 1.0, 1.9, KAYU2); plate('#a8583f', p, [(-2.3, 0), (2.3, 0), (1.3, .7), (-1.3, .7)], 1.6, (0, 1.6, 2.5))
    for x in (-1.8, 1.8): tube(KAYU, p, [(x, .95, 0), (x, .95, 2.5)], .1, line=.024); box(BATU2, p, (x, .95, .12), (.4, .4, .24), r=.04)
    for e in (-1, 1):
        box(BATU, p, (e * 1.9, -.2, .75), (.5, .5, 1.5), r=.05); box(BATU2, p, (e * 1.9, -.2, 1.55), (.64, .64, .16), r=.04); ball(EMAS, p, (e * 1.9, -.2, 1.78), .17, line=.02)
        box(KRIM, p, (e * 5.1, -.2, .25), (5.9, .3, .5), r=.04); [box(KRIM, p, (e * (2.5 + i * .62), -.2, .75), (.14, .12, .8), r=.04, line=.02) for i in range(9)]; box(KRIM, p, (e * 5.1, -.2, 1.0), (5.9, .1, .12), r=.03, line=.02)
    for x in (-5.6, 5.7): di(pohon, p, x, 1.6, 1.15)
    for x in (-3.4, 3.4): di(semak, p, x, .9, .7)
def s_kerja(p, malam=False):
    ruang(p, '#f3dcc0', '#c58a5c', '#8f5f45', '#a86b3e'); lathe('#3f6f8f', p, [(0, .02), (4.6, .02), (4.7, 0)], loc=(0, -.6, .02), sy=.4, line=.02); lathe(KRIM, p, [(4.1, .04), (4.3, .04)], loc=(0, -.6, .02), sy=.4, line=0)
    jendela_besar(p, 0, 3.7, 3.4, 2.7, '#33406e' if malam else '#bfe3f5', MERAH)
    if malam: ball('#fff0b8', p, (.95, 1.2, 4.35), (.26, .03, .26), line=0); [ball(PUTIH, p, (x, 1.2, z), .035, line=0) for x, z in ((-1.2, 4.5), (-.3, 4.1), (-.9, 3.1), (.4, 3.0))]
    bendera(p, -2.75); bendera(p, 2.5)
    for x0 in (-5.2, 5.3):
        box(KAYU2, p, (x0, 1.0, 2.3), (2.4, .7, 4.6), r=.05)
        for k in range(4):
            box(KAYU3, p, (x0, .68, .75 + k * 1.05), (2.1, .1, .86), r=.02, line=0)
            for i in range(7): box([MERAH, HIJAU, KUNING, BIRU, '#8c6cc8', KRIM][(i * 2 + k) % 6], p, (x0 - .84 + i * .28, .6, .68 + k * 1.05 + (i % 3) * .03), (.22, .14, .66 + (i % 3) * .06), r=.02, line=.014)
def s_makan(p, pukul=7.0):
    ruang(p, '#f4cfa8', '#b9744f', '#7d4c3a', '#8f5238'); jendela_besar(p, -3.9, 3.6, 2.2, 2.4, '#33406e', '#c93a55', KAYU2); ball('#fff0b8', p, (-3.5, 1.2, 4.2), (.24, .03, .24), line=0); [ball(PUTIH, p, (x, 1.2, z), .035, line=0) for x, z in ((-4.5, 4.3), (-4.2, 3.2), (-3.2, 3.1), (-4.7, 3.4))]
    o = empty('jam', p, (0, 1.3, 4.35)); ball(KAYU2, o, (0, 0, 0), (.85, .12, .85)); ball(KRIM, o, (0, -.06, 0), (.7, .1, .7), line=.02)
    for i in range(12): a = i / 12 * H.TAU; ball(GELAP, o, (math.sin(a) * .56, -.15, math.cos(a) * .56), .05 if i % 3 == 0 else .028, line=0)
    a, m = pukul / 12 * H.TAU, pukul % 1 * H.TAU; tube(GELAP, o, [(0, -.18, 0), (math.sin(a) * .34, -.18, math.cos(a) * .34)], .045, line=0); tube(MERAH2, o, [(0, -.19, 0), (math.sin(m) * .5, -.19, math.cos(m) * .5)], .03, line=0); ball(EMAS, o, (0, -.2, 0), .06, line=0)
    box(KAYU2, p, (4.0, 1.0, 1.1), (2.6, .7, 2.2), r=.05); [box(KAYU, p, (4.0 + e * .62, .63, 1.0), (1.1, .06, 1.7), r=.04, line=.02) for e in (-1, 1)]; [ball(EMAS, p, (4.0 + e * .15, .56, 1.1), .05, line=0) for e in (-1, 1)]
    for i, c in enumerate((BIRU, KRIM, MERAH)): lathe(c, p, [(0, 2.25), (.2, 2.25), (.3, 2.5), (.3, 2.55), (0, 2.5)], loc=(3.2 + i * .75, .9, 0), sy=1)
    box(PUTIH, p, (4.0, 1.3, 3.7), (1.5, .08, 1.15), r=.03); box('#bfe3f5', p, (4.0, 1.24, 3.7), (1.25, .03, .9), r=.02, line=0); ball('#fffcf7', p, (3.75, 1.2, 3.6), (.2, .03, .18), line=.012); ball('#cf9870', p, (4.2, 1.2, 3.6), (.2, .03, .18), line=.012); [ball('#3a2530', p, (3.75 + e * .15, 1.19, 3.76), (.06, .03, .06), line=0) for e in (-1, 1)]; [ball('#cf9870', p, (4.2 + e * .15, 1.19, 3.76), (.06, .03, .06), line=.01) for e in (-1, 1)]
def s_makan_kecil(p):  # rumah kecil di tepi sungai: dinding papan, satu jendela, dan rak sederhana
    ruang(p, '#dcc7a0', '#a98a5c', '#8a6a48', '#8f7048'); [box('#cbb48b', p, (x, 1.44, 4), (.05, .05, 8), r=.01, line=0) for x in [-8 + i * 1.15 for i in range(15)]]
    jendela_besar(p, -3.7, 3.5, 2.1, 2.0, '#33406e', '#5aa862', KAYU); ball('#fff0b8', p, (-3.3, 1.2, 4.0), (.22, .03, .22), line=0); [box('#6fb3d8', p, (-3.9 + i * .5, 1.22, 2.72 + (i % 2) * .08), (.42, .02, .05), r=.01, line=0) for i in range(3)]
    box(KAYU2, p, (3.6, 1.2, 3.1), (2.5, .5, .14), r=.03); [lathe(c, p, [(0, 3.17), (.18, 3.17), (.28, 3.4), (.28, 3.45), (0, 3.4)], loc=(3.1 + i * .95, 1.0, 0), sy=1) for i, c in enumerate((BIRU, BIRU))]
    box(PUTIH, p, (3.6, 1.3, 4.5), (1.3, .08, 1.0), r=.03); box('#bfe3f5', p, (3.6, 1.24, 4.5), (1.08, .03, .78), r=.02, line=0); ball('#fffcf7', p, (3.4, 1.2, 4.42), (.17, .03, .15), line=.012); ball('#cf9870', p, (3.78, 1.2, 4.42), (.17, .03, .15), line=.012)
    tube(KAYU3, p, [(.3, 1.0, 7.6), (.3, 1.0, 6.1)], .03); lathe(KUNING, p, [(.12, 6.2), (.5, 5.7), (.48, 5.66), (.1, 6.14)], loc=(.3, 1.0, 0), sy=1)
def air(p, z, c=AIR, c2=AIR2, y=0, d=6):
    box(c, p, (0, y, z - .5), (30, d, 1), r=.01, line=0)
    for i in range(22): box(c2, p, (-10 + (i * 3.7) % 20, y - d / 2 + .25 + (i * .83) % (d - .6), z + .005), (.5 + (i % 4) * .3, .05, .02), r=.008, line=0)
def s_kampung(p):
    for x, r, h, c in ((-5, 5, 4, '#b9dca6'), (5, 6, 4.8, '#a6d193'), (0, 5, 3, '#c5e3b2')): bukit(p, x, 10, r, h, c)
    box(RUMPUT, p, (0, 5, -.45), (30, 7, 1), r=.01, line=0); air(p, .02, y=.9, d=1.7); box(TANAH, p, (0, -2.4, -.4), (30, 5, 1), r=.05, line=0); box(RUMPUT, p, (0, -.1, -.36), (30, .4, 1), r=.05, line=0)
    for x, c, a, k in ((-4.9, '#ffe3c2', MERAH, 1), (-1.7, '#dcebf7', HIJAU, .9), (1.5, '#ffeab8', BIRU, .95), (4.9, '#ffd9e2', MERAH2, 1)): o = empty('r', p, (x, 3.1, .05)); o.scale = (k,) * 3; rumah_panggung(o, c, a)
    for x in (-6.7, 3.2, 6.9): di(pohon, p, x, 2.8, .95)
    for x in (-3.3, .1): di(semak, p, x, 2.4, .7)
    o = empty('j', p, (0, .9, 0)); [box(KAYU, o, (2.95 + (i % 2) * .03, -1.1 + i * .25, .32), (1.3, .22, .1), r=.03, line=.016) for i in range(10)]; [tube(KAYU3, o, [(2.95 + e * .65, y, .3), (2.95 + e * .65, y, 1.0)], .05) for e in (-1, 1) for y in (-1.05, 1.0)]; [tube(KAYU2, o, [(2.95 + e * .65, -1.05, .9), (2.95 + e * .65, 1.0, .9)], .04) for e in (-1, 1)]
def s_banjir(p):
    for x, r, h, c in ((-5, 5, 4, '#9db896'), (5, 6, 4.8, '#8fae88')): bukit(p, x, 10, r, h, c)
    for x, c, a, k, z, m in ((-4.7, '#ffe3c2', MERAH, 1, -1.5, .1), (-1.5, '#dcebf7', HIJAU, .9, -1.9, -.12), (1.9, '#ffeab8', BIRU, .95, -1.6, .05), (5.1, '#ffd9e2', MERAH2, 1, -2.0, -.16)): o = empty('r', p, (x, 3.1, z)); o.scale = (k,) * 3; o.rotation_euler = (0, m, 0); rumah_panggung(o, c, a)
    for x in (-6.8, 3.6, 7): di(pohon, p, x, 2.8, .95, -1.2)
    air(p, .05, '#8f7a5c', '#b39d7c', y=1, d=12)
    for x, y, r in ((-3, 0, .3), (.6, .6, -.2), (3.4, -.4, .5), (-5.2, .8, 0)): box(KAYU2, p, (x, y, .08), (1.5, .22, .14), r=.05, rot=(0, .05, r))
    lathe(MERAH, p, [(0, .0), (.3, .02), (.42, .32), (.36, .32), (0, .2)], loc=(4.9, -.6, .05), rot=(.2, .3, 0), sy=1)
def s_bendungan(p):
    for x, r, h, c in ((-9, 4.5, 7, '#7fa876'), (9, 4.5, 7.4, '#7fa876')): bukit(p, x, 5, r, h, c)
    box('#c6c9d6', p, (0, 5, 2.6), (13, 1.4, 5.2), r=.05); box('#aeb3c6', p, (0, 4.5, 5.25), (13.4, 1.8, .3), r=.05)
    for i in range(12): box('#aeb3c6', p, (-5.9 + (i * 2.9) % 12, 4.28, .8 + (i * 1.1) % 3.8), (.8, .03, .22), r=.02, line=0)
    for x in (-3.3, 0, 3.3): box('#8b91a8', p, (x, 4.2, 3.4), (1.7, .3, 2.6), r=.05); box(AIR2, p, (x, 4.05, 1.9), (1.35, .2, 3.9), r=.05, line=.02); [box(PUTIH, p, (x + d, 3.92, 1.7 + d), (.1, .05, 2.6), r=.03, line=0) for d in (-.4, 0, .38)]; box('#5b6178', p, (x, 4.0, 4.25), (1.4, .2, .9), r=.04)
    tube('#3b1f3f', p, [(4.7, 4.25, 5.0), (4.9, 4.25, 4.3), (4.6, 4.25, 3.7), (4.95, 4.25, 3.0), (4.75, 4.25, 2.3)], .035, line=0); tube('#3b1f3f', p, [(4.9, 4.25, 4.3), (5.3, 4.25, 4.0)], .025, line=0)
    air(p, .0, y=2.2, d=3.6); box(TANAH, p, (0, -1.6, -.4), (30, 4, 1), r=.03, line=0); [box(KAYU, p, (-7 + i * 1.55, .25, .5), (.14, .14, 1.0), r=.03, line=.02) for i in range(10)]; box(KAYU, p, (0, .25, .85), (16, .1, .14), r=.03, line=.02)
def s_kamar(p, terang=False):
    ruang(p, '#c9d8ec', '#8ba3c9', '#8a6a5a', '#6f88b0'); jendela_besar(p, -3.6, 3.6, 2.4, 2.5, '#bfe3f5' if terang else '#33406e', '#5b78b8'); terang or ball('#fff0b8', p, (-3.2, 1.2, 4.2), (.24, .03, .24), line=0)
    di(G.lampu_meja, p, 3.9, .8, 1.2); box(KAYU2, p, (.3, 1.15, 1.9), (4.4, .25, 3.0), r=.2); box(KAYU, p, (.3, 1.0, 1.95), (3.9, .1, 2.5), r=.15, line=.02); box(PUTIH, p, (.3, .75, 2.0), (2.6, .4, 1.3), r=.2)
def s_rs(p, terang=False):
    ruang(p, '#d5ece4', '#a5d2c6', '#b9c4cc', '#7fb8a8'); jendela_besar(p, -3.9, 3.7, 2.2, 2.3, '#bfe3f5' if terang else '#33406e', '#eef7f4'); terang or ball('#fff0b8', p, (-3.5, 1.2, 4.2), (.22, .03, .22), line=0)
    box(PUTIH, p, (.3, 1.36, 4.9), (1.5, .1, 1.5), r=.12); box(MERAH, p, (.3, 1.28, 4.9), (.95, .05, .3), r=.04, line=0); box(MERAH, p, (.3, 1.28, 4.9), (.3, .05, .95), r=.04, line=0)
    box(PUTIH, p, (4.1, 1.0, 1.9), (2.3, .7, 3.8), r=.06); box('#bfe6f7', p, (4.1, .63, 2.6), (1.9, .05, 1.9), r=.03, line=.02)
    for k in range(2):
        box(PUTIH, p, (4.1, .6, 1.85 + k * .9), (1.9, .06, .09), r=.01, line=.014)
        for i in range(4): c = ('#c9793f', BIRU, KUNING, HIJAU)[(i + k) % 4]; box(c, p, (3.45 + i * .44, .57, 2.12 + k * .9), (.27, .06, .42), r=.05, line=.016); box(PUTIH, p, (3.45 + i * .44, .53, 2.38 + k * .9), (.17, .05, .1), r=.02, line=.01)
    [box('#e6f2ee', p, (4.1 + e * .5, .62, .85), (.9, .06, 1.2), r=.04, line=.02) for e in (-1, 1)]
    tube(ABU2, p, [(-1.9, .6, 0), (-1.9, .6, 3.7)], .05); tube(ABU2, p, [(-2.25, .6, 3.6), (-1.55, .6, 3.6)], .04); box('#d8f0fb', p, (-2.2, .55, 3.15), (.42, .12, .7), r=.1); tube('#9cc7dc', p, [(-2.2, .5, 2.8), (-2.1, .45, 2.2), (-1.4, .4, 1.8)], .018, line=0)
    box(ABU, p, (.3, 1.1, 1.9), (3.9, .2, 2.5), r=.12); [box(PUTIH, p, (-1.2 + i * .75, .97, 1.95), (.14, .06, 2.0), r=.03, line=.016) for i in range(5)]; box(PUTIH, p, (.3, .75, 2.0), (2.6, .4, 1.3), r=.2)
def s_penjara(p):
    ruang(p, '#c3c8d6', '#9aa1b8', '#6b6f84', '#868da6'); box('#8f97b0', p, (3.6, 1.36, 4.3), (1.9, .1, 1.5), r=.03); box('#dff0fa', p, (3.6, 1.3, 4.3), (1.6, .03, 1.2), r=.02, line=0); [tube('#5b6178', p, [(3.0 + i * .4, 1.2, 3.6), (3.0 + i * .4, 1.2, 5.0)], .05, line=.014) for i in range(4)]
    o = empty('jam', p, (-3.4, 1.3, 4.4)); ball('#5b6178', o, (0, 0, 0), (.62, .1, .62)); ball(PUTIH, o, (0, -.05, 0), (.52, .1, .52), line=0); a = 7 / 12 * H.TAU; tube(GELAP, o, [(0, -.18, 0), (math.sin(a) * .26, -.18, math.cos(a) * .26)], .035, line=0); tube(GELAP, o, [(0, -.18, 0), (0, -.18, .4)], .025, line=0)
    for z in (2.6, 5.6): box('#b2b8ca', p, (0, 1.4, z), (18, .06, .05), r=.01, line=0)
def s_longsor(p):
    for x, r, h, c in ((-4, 7, 6.4, '#a67c58'), (5, 6, 5, '#b58a63')): bukit(p, x, 8, r, h, c)
    for i in range(16): x = -7 + (i * 2.63) % 14; z = 1.2 + (i * 1.37) % 2.9; box(KAYU2, p, (x, 5.2, z), (.34, .3, .36), r=.05, line=.02); ball('#e3c199', p, (x, 5.1, z + .18), (.17, .14, .05), line=.01)
    box('#9a7150', p, (0, 3, -.45), (30, 9, 1), r=.02, line=0)
    for x, c, a, m, z in ((-3.9, '#ffe3c2', MERAH, .3, -1.7), (4.3, '#dcebf7', HIJAU, -.25, -1.6)): o = empty('r', p, (x, 2.6, z)); o.rotation_euler = (0, m, 0); rumah_panggung(o, c, a)
    for x, y, r, h in ((-5.4, 1.6, 2.0, .8), (-1.2, 2.2, 2.6, 1.0), (2.3, 1.6, 1.9, .7), (6, 1.4, 1.8, .9)): ball('#8a6244', p, (x, y, 0), (r, .8, h))
    for x, y, r in ((-2.4, .4, .4), (1.2, .7, -.3), (4.6, .1, .2)): box(KAYU2, p, (x, y, .15), (1.8, .25, .22), r=.05, rot=(0, .08, r))
def s_bukit(p):
    for x, r, h, c in ((-5.5, 5, 3.6, '#a6d193'), (6, 6, 3, '#b9dca6')): bukit(p, x, 10, r, h, c)
    box(RUMPUT, p, (0, 2, -.5), (30, 9, 1), r=.02, line=0); ball('#86c470', p, (0, 3, -.3), (8, 3, 1.1), line=0); di(pohon, p, -3.1, 1.8, 1.75, .5)
    o = empty('n', p, (.6, 1.4, .35)); box(ABU, o, (0, 0, .55), (1.1, .3, 1.1), r=.2); ball(ABU, o, (0, 0, 1.05), (.55, .15, .35)); plate(MERAH, o, H.HEART(.16), .04, (0, -.17, .85), line=.014); [box(ABU2, o, (0, -.16, z), (w, .03, .07), r=.01, line=0) for z, w in ((.5, .6), (.32, .42))]
    for i, c in enumerate((MERAH, KUNING, PUTIH, '#ffb3c4', KUNING, MERAH)): tube('#4f9a3c', o, [(-.9 + i * .36, -.35, -.1), (-.88 + i * .36, -.35, .18)], .025, line=0); ball(c, o, (-.88 + i * .36, -.37, .24), .1, line=.014)
    box(KAYU, p, (3.4, 1.3, .85), (2.2, .6, .12), r=.04); box(KAYU, p, (3.4, 1.6, 1.35), (2.2, .1, .4), r=.04); [box(KAYU3, p, (3.4 + e * .9, 1.3, .55), (.14, .5, .6), r=.03) for e in (-1, 1)]

# ================= bagian depan (berdiri di depan tokoh) =================
def mangkuk(p, x, uap=True, isi=True, y=0, z=0, c=BIRU, k=1.):
    o = empty('m', p, (x, y, z)); o.scale = (k,) * 3; lathe(c, o, [(0, 0), (.24, 0), (.26, .06), (.5, .42), (.5, .48), (.44, .48), (0, .34)], sy=.9); lathe(KRIM, o, [(.46, .36), (.515, .46), (.515, .49), (.49, .49)], sy=.9, line=0)
    if isi: ball('#f0b45c', o, (0, 0, .43), (.45, .4, .05), line=0); [ball(q, o, (a, -.1 + b, .49), (.09, .08, .05), line=.01) for q, a, b in ((HIJAU, -.18, 0), ('#ff9a3c', .08, -.06), (HIJAU, .22, .1), ('#ff9a3c', -.04, .14))]
    if uap: [tube(PUTIH, o, [(d + math.sin(q * 9) * .05, -.1, .62 + q) for q in [i * .05 for i in range(11)]], .026, line=.01) for d in (-.16, .04, .22)]
    tube(ABU2, o, [(.62, -.25, .03), (.9, -.3, .03)], .03, line=.012); ball(ABU2, o, (.56, -.24, .04), (.1, .06, .03), line=.012)
def meja_makan(kiri, kanan):
    def f(p):
        box(KAYU, p, (0, 0, 1.05), (7.6, 1.6, .2), r=.06); box(KRIM, p, (0, -.03, 1.16), (6.8, 1.6, .05), r=.02, line=.02)
        for i in range(14): plate(KRIM, p, [(-.25, 0), (.25, 0), (0, -.26)], .03, (-3.15 + i * .485, -.83, 1.16), line=.014)
        box(KAYU2, p, (0, .1, .5), (6.9, .9, 1.0), r=.04)
        mangkuk(p, -1.9, z=1.19, **kiri); mangkuk(p, 1.5, z=1.19, **kanan)
        lathe(PUTIH, p, [(0, 0), (.16, 0), (.2, .25), (.1, .42), (.13, .5), (0, .5)], loc=(-.1, .2, 1.19), sy=1); [tube('#4f9a3c', p, [(-.1, .2, 1.6), (-.1 + d, .2, 1.95)], .02, line=0) for d in (-.15, 0, .15)]; [ball(c, p, (-.1 + d * 1.1, .15, 2.0 + (.06 if d == 0 else 0)), .1, line=.014) for d, c in ((-.15, MERAH), (0, KUNING), (.15, PUTIH))]
    return f
ADA, DINGIN, KOSONG = dict(uap=True), dict(uap=False), dict(uap=False, isi=False)
def meja_walikota(p):
    box('#8f4f36', p, (0, 0, .62), (6.6, 1.1, 1.24), r=.05); box('#7a4028', p, (0, -.1, 1.28), (7.0, 1.5, .16), r=.05); [box('#a86b3e', p, (-2.1 + i * 2.1, -.56, .62), (1.8, .06, .86), r=.04, line=.02) for i in range(3)]; ball(EMAS, p, (0, -.62, .64), (.3, .05, .3), line=.02); ball(MERAH, p, (0, -.67, .64), (.15, .04, .15), line=0)
    for i in range(4): box(PUTIH, p, (1.0 + (i % 2) * .05, -.1, 1.39 + i * .05), (.9, .6, .045), r=.01, line=.012)
    o = empty('t', p, (-2.3, -.1, 1.36)); box(MERAH2, o, (0, 0, .13), (.75, .55, .26), r=.08); box(MERAH, o, (0, 0, .36), (.95, .2, .16), r=.07); ball(KRIM, o, (0, -.28, .15), (.13, .04, .1), line=0)
def ranjang(p):
    box(KAYU2, p, (0, -.9, .6), (4.5, .2, 1.1), r=.12); box('#7fa6d9', p, (0, -.3, 1.0), (4.2, 1.5, .8), r=.2); box(KRIM, p, (0, .2, 1.42), (4.2, .6, .22), r=.1)
    for x, z in ((-1.5, .95), (-.5, 1.12), (.5, .95), (1.5, 1.12)): plate('#b9d0ef', p, H.STAR(.13), .03, (x, -1.06, z + .0), line=0)
def ranjang_rs(p):
    box(ABU2, p, (0, -.9, .55), (4.5, .12, .16), r=.05); [box(ABU2, p, (e * 2.15, -.9, .6), (.16, .16, 1.2), r=.05) for e in (-1, 1)]; box('#8fcdbb', p, (0, -.3, 1.0), (4.2, 1.5, .8), r=.2); box(PUTIH, p, (0, .2, 1.42), (4.2, .6, .22), r=.1)
    box(PUTIH, p, (1.2, -1.08, .98), (.5, .04, .5), r=.03, line=.016); box(MERAH, p, (1.2, -1.12, .98), (.3, .03, .09), r=.01, line=0); box(MERAH, p, (1.2, -1.12, .98), (.09, .03, .3), r=.01, line=0)
def kaca(p):
    box('#8b91a8', p, (0, 0, .6), (11, 1.0, 1.2), r=.04); box('#a9b0c6', p, (0, 0, 1.25), (11.2, 1.3, .14), r=.04)
    box('#5b6178', p, (0, 0, 3.4), (.26, .3, 4.3), r=.05); box('#5b6178', p, (0, 0, 5.45), (11.2, .3, .24), r=.05)
    for x in (-3.4, -3.0, 2.9, 3.3): tube('#eef6fb', p, [(x, .1, 3.2), (x + .9, .1, 4.9)], .03, line=0)
def buku(p): box('#8f5238', p, (0, 0, .9), (1.3, .22, 1.7), r=.06, rot=(0, .08, 0)); box(KRIM, p, (.06, -.02, .9), (1.2, .16, 1.58), r=.03, rot=(0, .08, 0), line=0); box('#b9744f', p, (-.02, -.14, .9), (1.3, .06, 1.7), r=.05, rot=(0, .08, 0)); box(KRIM, p, (.02, -.19, 1.15), (.8, .03, .42), r=.03, rot=(0, .08, 0), line=.014); plate(MERAH, p, H.HEART(.1), .03, (.04, -.21, 1.15), line=0)
def lukisan(p):  # gambar Kiki: Bubu memayungi rumah-rumah
    box(PUTIH, p, (0, 0, .95), (2.3, .05, 1.7), r=.02, rot=(0, -.05, 0)); o = empty('l', p, (0, -.05, .95)); o.rotation_euler = (0, -.05, 0); box('#9fd48a', o, (0, 0, -.68), (2.1, .02, .22), r=.01, line=0)
    [box(c, o, (x, -.01, -.45), (.34, .02, .3), r=.01, line=.01) or plate(MERAH, o, [(-.24, 0), (.24, 0), (0, .2)], .02, (x, -.01, -.3), line=.01) for x, c in ((-.75, KUNING), (-.35, BIRU), (.5, '#ffb3c4'), (.88, KUNING))]
    ball(PUTIH, o, (.06, -.02, -.12), (.2, .02, .17), line=.014); [ball(GELAP, o, (.06 + e * .15, -.02, .03), .05, line=0) for e in (-1, 1)]; [ball(GELAP, o, (.06 + e * .07, -.045, -.1), .018, line=0) for e in (-1, 1)]; ball(MERAH, o, (.06, -.02, -.42), (.15, .02, .17), line=.014)
    tube(GELAP, o, [(.2, -.03, -.35), (.3, -.03, .35)], .016, line=0); plate(MERAH, o, [(math.cos(a) * 1.0 + .2, math.sin(a) * .4 + .3) for a in [math.pi * i / 16 for i in range(17)]], .02, (0, -.03, 0), line=.014); [box('#6fb3ee', o, (x, -.01, z), (.02, .02, .14), r=.005, line=0) for x, z in ((-1, .6), (-.7, .74), (1.02, .7), (-.95, .1), (1.05, .25))]
def serum(p): i_obat(p)
def kertas(p): box(KRIM, p, (0, 0, .62), (1.7, .05, 1.0), r=.02, rot=(0, -.07, 0)); [tube(GELAP, p, [(-.6 + a * .1, -.05, z + .035 * math.sin(a * 2.3 + z * 9) + .007 * a) for a in range(n)], .02, line=0) for z, n in ((.8, 12), (.58, 9))]; plate(MERAH, p, H.HEART(.1), .03, (.5, -.05, .36), line=0)
def koin(p): ball('#d99a1e', p, (0, .05, .57), (.55, .06, .55)); ball(EMAS, p, (0, 0, .57), (.44, .06, .44), line=0); plate('#d99a1e', p, H.STAR(.22), .02, (0, -.08, .57), line=0)
def surat(p): box(KRIM, p, (0, 0, .9), (1.5, .05, 1.7), r=.02, rot=(0, .06, 0)); [box(ABU2, p, (.02 - .02 * i, -.05, 1.5 - i * .17), (1.1 if i % 3 else .8, .02, .05), r=.005, rot=(0, .06, 0), line=0) for i in range(6)]; ball(MERAH2, p, (.4, -.06, .32), (.18, .04, .18), line=.016); tube(GELAP, p, [(-.5, -.06, .36), (-.35, -.06, .46), (-.3, -.06, .3), (-.1, -.06, .42), (.05, -.06, .34)], .016, line=0)

L = (14.22, 8.0)
TEMPAT.clear(); TEMPAT.update({
    **{f's-{n}': (f, *L, b, 120, 9) for n, f, b in (('balaikota', s_balaikota, 1.5), ('dinas', s_dinas, 1.5), ('kerja', s_kerja, 1.3), ('makan', s_makan, 1.3), ('kampung', s_kampung, 1.9), ('banjir', s_banjir, 1.5), ('bendungan', s_bendungan, 1.4), ('kamar', s_kamar, 1.3), ('rs', s_rs, 1.3), ('kerja-malam', lambda p: s_kerja(p, True), 1.3), ('makan-kecil', s_makan_kecil, 1.3), ('kamar-terang', lambda p: s_kamar(p, True), 1.3), ('rs-terang', lambda p: s_rs(p, True), 1.3), *((f'makan-{n}', (lambda j: lambda p: s_makan(p, j))(j), 1.3) for n, j in (('2130', 9.5), ('2200', 10.0), ('2230', 10.5), ('2315', 11.25))), ('penjara', s_penjara, 1.3), ('longsor', s_longsor, 1.5), ('bukit', s_bukit, 1.5), ('cg-sungai', cg_sungai, 1.9), ('cg-genggam', cg_genggam, 1.0), ('cg-payung', cg_payung, 1.3), ('cg-peluk', cg_peluk, 1.2), ('cg-peluk-kecil', lambda p: cg_peluk(p, kecil=True), 1.2), ('cg-peluk-2200', lambda p: cg_peluk(p, 10.0), 1.2), ('cg-meja', cg_meja(True), 1.0), ('cg-meja-tirta', cg_meja(False), 1.0))},
    'f-meja': (meja_makan(ADA, ADA), 8.0, 2.7, 0, 160, 9), 'f-meja-dingin': (meja_makan(KOSONG, DINGIN), 8.0, 2.7, 0, 160, 9), 'f-kerja': (meja_walikota, 7.4, 2.5, 0, 160, 9), 'f-ranjang': (ranjang, 4.8, 1.9, .1, 200, 9), 'f-ranjang-rs': (ranjang_rs, 4.8, 1.9, .1, 200, 9), 'f-kaca': (kaca, 11.4, 5.7, 0, 130, 3),
    'f-gerobak': (G.gerobak, 5.4, 4.6, .3, 160, 11),
    'b-buku': (buku, 1.7, 1.9, 0, 220, 0), 'b-lukisan': (lukisan, 2.6, 1.95, 0, 220, 0), 'b-serum': (serum, 1.0, 1.35, .08, 260, 8), 'b-kertas': (kertas, 2.0, 1.3, 0, 220, 0), 'b-surat': (surat, 1.8, 1.9, 0, 220, 0), 'b-mangkuk': (lambda p: mangkuk(p, -.1), 1.9, 1.5, .08, 220, 16), 'b-mangkuk-dingin': (lambda p: mangkuk(p, -.1, uap=False), 1.9, 1.5, .08, 220, 16), 'b-gembok': (i_gembok, 1.2, 1.35, .08, 110, 8), 'b-koin': (koin, 1.15, 1.15, .06, 110, 11), 'b-piala': (i_piala, 1.6, 1.5, .08, 110, 8), 'b-hati': (lambda p: plate(MERAH, p, H.HEART(.55), .05, (0, 0, .7), line=0), 1.6, 1.5, 0, 110, 0),
})
if __name__ == '__main__':
    for n in MAU or list(ORANG) + list(TEMPAT): (tempat if n in TEMPAT else tokoh)(n); print('SELESAI', n, flush=True)
