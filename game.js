/* Tampilan, simpanan, dan tombol. Aturan cerita ada di mesin.js, dan semua teks cerita ada di naskah.js. */
const $ = s => document.querySelector(s), C = baca(NASKAH), G = n => `gambar/${n}.webp?v=${VERSI}`;  // VERSI diisi oleh alat/versi.js
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const KUNCI = 'pulang-bubu', DALAM = new Set(['kerja', 'makan', 'kamar', 'rs', 'kerja-malam', 'makan-kecil', 'kamar-terang', 'rs-terang', 'makan-2130', 'makan-2200', 'makan-2230', 'makan-2315', 'penjara', 'cg-genggam', 'cg-peluk-2200', 'cg-meja']), LETAK = { kiri: 26, tengah: 50, kanan: 74 };
const TOKOH = { Bubu: /^(walikota|bubu)/, Dudu: /^dudu/, Sekar: /^sekar/, Kiki: /^kiki/, 'Dokter Laras': /^dokter/, 'Pak Tirta': /^kakek/, 'Pak Gembul': /^keuangan/, 'Pak Senin': /^senin/ };
// lebar dan jarak bawah benda depan, dihitung terhadap tinggi tokoh
const DEPAN = { meja: [2.5, -.3], 'meja-dingin': [2.5, -.3], kerja: [2.35, -.22], ranjang: [1.5, -.21], 'ranjang-rs': [1.5, -.21], kaca: [3.56, -.24], gerobak: [1.9, -.34], massa: [3.3, -.52] };

const KECIL = { kiki: .8 };  // Kiki masih anak-anak
const posisi = (a, k) => {
  if (a.latar === 'bukit') return 80; if (a.depan === 'gerobak') return 50 + (LETAK[k] - 50) * .5;
  const ada = Object.keys(a.tokoh || {}), berdua = ada.length === 2 && ada.includes('tengah') && innerWidth < innerHeight;  // di layar tegak, tokoh di tengah digeser supaya tidak menutupi temannya
  return berdua ? (ada.includes('kiri') ? { kiri: 24, tengah: 66 } : { tengah: 34, kanan: 76 })[k] : LETAK[k];
};
/* Gambar adegan dalam bingkai, untuk layar akhir dan daftar akhir cerita */
function bingkai(a) {
  const d = DEPAN[a.depan] || [0, 0], t = 78, w = a.depan === 'massa' ? 195 : d[0] * t;
  return `<div class="bingkai ${a.waktu}"><div class="langit"></div><div class="latar" style="background-image:url(${G('s-' + a.latar)})"></div><div class="rona"></div>${Object.entries(a.tokoh).map(([k, [n, r]]) => `<img alt="" style="height:${t}%;bottom:-4%;left:${50 + (posisi(a, k) - 50) * .92}%" src="${G(n + '-' + r)}">`).join('')}${a.depan ? `<img alt="" style="width:${w * 9 / 16}%;bottom:${d[1] * t}%;left:50%" src="${G('f-' + a.depan)}">` : ''}</div>`;
}

// ---------- simpanan ----------
const KOSONG = { akhir: {}, bab: {}, baca: {}, atur: { musik: .6, efek: .7, cepat: 2, huruf: 1, otomatis: false } };
let S = KOSONG; try { S = { ...KOSONG, ...JSON.parse((localStorage.getItem(KUNCI) || localStorage.getItem('presiden-bubu') || '{}').replaceAll('"rakyat":', '"warga":'))  /* nama lama game ini */ }; S.atur = { ...KOSONG.atur, ...S.atur }; } catch { }
let tersimpan = true;
// Tab lain mungkin sudah menemukan ending atau bab baru, jadi keduanya digabungkan sebelum simpanan ditulis
const gabung = () => { const t = JSON.parse(localStorage.getItem(KUNCI) || '{}'); for (const id in t.akhir) if (!S.akhir[id] && sahAkhir(id, t.akhir[id])) S.akhir[id] = t.akhir[id]; for (const id in t.bab) if (id in C.label) S.bab[id] ||= t.bab[id]; };
const simpan = () => { try { gabung(); } catch { } try { localStorage.setItem(KUNCI, JSON.stringify(S)); tersimpan = true; } catch { tersimpan = false; } };
const SIDIK = C.op.length + ':' + NASKAH.length;  // simpanan dari naskah versi lain tidak dapat dilanjutkan di tengah bab
if (S.sidik !== SIDIK) { if (S.main) { const id = S.main.bab.startsWith('bab5') ? 'bab4' : S.main.bab, b = S.bab[id]; S.main = b && id in C.label ? { p: C.label[id], v: { ...AWAL, ...b }, a: {}, bab: id, riwayat: [] } : null; } S.baca = {}; } S.sidik = SIDIK;  // nomor baris berubah, jadi tanda sudah dibaca ikut dikosongkan

let jedaPilih = 450;  // pilihan belum dapat ditekan selama waktu ini, supaya ketukan untuk melanjutkan tidak memilih
if (!S.suasana && Object.keys(S.akhir).length) S.suasana = 'sedih';  // simpanan lama hanya berisi akhir yang sedih
let M = null, ketik = null, tunggu = null, siap = false, terkunci = false;
// M: p posisi, v angka, a keadaan panggung, bab, riwayat

// ---------- panggung ----------
const P = $('#panggung'), ctx = $('#hujan').getContext('2d'); let tetes = [], giliran = 0, depanKini = '';
function ukuran() {
  const tegak = innerWidth < innerHeight, bertiga = document.querySelectorAll('#tokoh img').length > 2;  // tiga tokoh di layar sempit harus lebih kecil
  const t = P.clientHeight && Math.min(P.clientHeight * (tegak ? .66 : .78), innerWidth * (tegak ? bertiga ? .54 : .7 : .6)); P.style.setProperty('--tt', t + 'px');
  const d = $('#depan img'); if (d) { const [w, b] = DEPAN[depanKini]; d.style.width = (depanKini === 'massa' ? Math.max(w * t, innerWidth * 1.08) : w * t) + 'px'; d.style.bottom = b * t + 'px'; d.style.maxWidth = 'none'; }
  const c = $('#hujan'); c.width = P.clientWidth; c.height = P.clientHeight; tetes = Array.from({ length: Math.round(c.width * c.height / 5200) }, () => [Math.random() * c.width, Math.random() * c.height, .6 + Math.random() * .7]);
}
addEventListener('resize', () => { if (M) { ukuran(); if ($('#pilihan').hidden) muat(); } });
let hujanJalan = false;
function rintik() {
  const c = $('#hujan'); hujanJalan = !!c.dataset.ya && !matchMedia('(prefers-reduced-motion: reduce)').matches; if (!hujanJalan) return; requestAnimationFrame(rintik); ctx.clearRect(0, 0, c.width, c.height); ctx.strokeStyle = '#e4edf799'; ctx.lineWidth = 2; ctx.beginPath();
  for (const t of tetes) { ctx.moveTo(t[0], t[1]); ctx.lineTo(t[0] - 5 * t[2], t[1] + 20 * t[2]); t[0] -= 3.4 * t[2]; t[1] += 14 * t[2]; if (t[1] > c.height) { t[1] = -20; t[0] = Math.random() * (c.width + 80); } } ctx.stroke();
}
/* Menunggu gambar adegan berikutnya siap, paling lama 2,5 detik, supaya tidak muncul sepotong-sepotong di internet lambat */
const siapkan = a => Promise.race([new Promise(r => setTimeout(r, 2500)), Promise.all([a.latar && 's-' + a.latar, a.depan && 'f-' + a.depan, ...Object.values(a.tokoh || {}).map(t => t.join('-'))].filter(Boolean).map(n => { const g = new Image(); g.src = G(n); return g.decode().catch(() => { }); }))]);
function gambarPanggung(a, pudar) {
  const nomor = ++giliran, pasang = () => {
    P.classList.remove('ganti'); depanKini = a.depan;
    const w = (a.waktu || 'siang').split(' '), basah = w.includes('hujan'), luar = !DALAM.has(a.latar);
    P.className = w.join(' ') + (a.benda ? ' berbenda' : ''); $('#latar').style.backgroundImage = a.latar ? `url(${G('s-' + a.latar)})` : ''; $('#latar').style.backgroundPositionX = a.latar === 'bukit' ? '68%' : ''; $('#latar').classList.toggle('geser', (a.latar || '').startsWith('cg-meja'));
    const c = $('#hujan'); c.dataset.ya = basah && luar ? '1' : ''; if (!hujanJalan) rintik(); if (!c.dataset.ya) ctx.clearRect(0, 0, c.width, c.height); Suara.hujan(basah);
    $('#tokoh').innerHTML = Object.entries(a.tokoh || {}).map(([k, [n, r]]) => `<img alt="" data-n="${n}" data-r="${r}" style="--k:${KECIL[n] || 1};left:${posisi(a, k)}%" src="${G(n + '-' + r)}">`).join('');
    $('#depan').innerHTML = a.depan ? `<img alt="" src="${G('f-' + a.depan)}">` : ''; benda(a.benda); ukuran();
  };
  if (pudar) { terkunci = true; P.classList.add('ganti'); setTimeout(async () => { await siapkan(a); if (nomor !== giliran) return; terkunci = false; if (M) pasang(); }, 330); } else { terkunci = false; pasang(); }
}
const benda = n => { $('#tempat-benda').innerHTML = n ? `<img id="benda" alt="" src="${G('b-' + n)}">` : ''; P.classList.toggle('berbenda', !!n); };
setInterval(() => { for (const g of document.querySelectorAll('#tokoh img[data-r=diam]')) if (Math.random() < .55) { g.src = G(g.dataset.n + '-kedip'); setTimeout(() => { if (g.dataset.r === 'diam') g.src = G(g.dataset.n + '-diam'); }, 130); } }, 2600);
function angka(ubah = {}) {
  const v = M.v; $('#u-warga span').textContent = v.warga; $('#u-kas span').textContent = v.kas; $('#u-janji span').textContent = v.janji;
  $('#atas').querySelectorAll('.ukur').forEach(u => u.hidden = M.bab === 'prolog');
  for (const k in ubah) if (ubah[k] && $('#u-' + k)) { $('#u-' + k + ' i')?.remove(); const i = document.createElement('i'); i.textContent = (ubah[k] > 0 ? '+' : '−') + Math.abs(ubah[k]); if (ubah[k] < 0) i.className = 'minus'; $('#u-' + k).append(i); setTimeout(() => i.remove(), 2700); }
}

// ---------- menjalankan cerita ----------
function jalan() {
  const a = structuredClone(M.a); let pindah = false, kotor = false, ubah = {}, hening = 0;
  M.p = maju(C, M.p, M.v, (o, u) => {
    if (o.t === 'atur') { for (const k in u) ubah[k] = (ubah[k] || 0) + u[k]; return; }
    if (o.t === 'jeda') { hening = o.a * 1000; return; }
    if (o.t === 'suara') return Suara.main(o.a); if (o.t === 'musik') { a.musik = o.a; return Suara.musik(o.a); }
    kotor = true;
    if (o.t === 'latar') { const [n, ...w] = o.a.split(' '); a.latar = n; a.waktu = (w.filter(x => x !== 'hujan')[0] || 'siang') + (w.includes('hujan') ? ' hujan' : ''); a.tokoh = {}; a.depan = a.benda = ''; pindah = true; }
    if (o.t === 'depan') a.depan = o.a === '-' ? '' : o.a; if (o.t === 'benda') a.benda = o.a === '-' ? '' : o.a;
    if (o.t === 'tokoh') { a.tokoh = {}; for (const x of o.a.split(' ')) { const [, k, n, r] = x.match(/^(\w+)=(.+):(\w+)$/); a.tokoh[k] = [n, r]; } }
  });
  const o = C.op[M.p]; M.a = a;
  if (o.t === 'bab') { S.bab[o.id] = { ...M.v }; M.bab = o.id; M.a = {}; simpanMain(); return layarBab(o); }
  if (o.t === 'tamat') return tamat(o.a);
  if (o.siapa && o.raut) for (const t of Object.values(a.tokoh || {})) if (TOKOH[o.siapa].test(t[0])) t[1] = o.raut;
  simpanMain();
  if (kotor) gambarPanggung(a, pindah);
  angka(ubah); o.t === 'pilih' ? tampilPilihan(o) : tampilTeks(o, pindah, hening);
}
const simpanMain = () => { if (!M.ulang) S.main = M; simpan(); };
function catat(kelas, siapa, teks) { if (M.riwayat.at(-1)?.[2] === teks) return; M.riwayat.push([kelas, siapa || '', teks]); if (M.riwayat.length > 120) M.riwayat.shift(); }
function bicara(o) {
  for (const g of document.querySelectorAll('#tokoh img')) { const ini = o.siapa && TOKOH[o.siapa].test(g.dataset.n); g.classList.toggle('redup', !!o.siapa && !ini && document.querySelectorAll('#tokoh img').length > 1); g.classList.remove('bicara'); if (ini) { if (o.raut) { g.dataset.r = o.raut; g.src = G(g.dataset.n + '-' + o.raut); } void g.offsetWidth; g.classList.add('bicara'); } }
}
function muat() {  // mengecilkan huruf sedikit demi sedikit jika teks melebihi kotaknya
  const T = $('#teks'), I = $('#isi'), g = getComputedStyle(I), ruang = I.clientHeight - parseFloat(g.paddingTop) - parseFloat(g.paddingBottom); T.style.fontSize = '';
  for (let f = parseFloat(getComputedStyle(T).fontSize); T.offsetHeight > ruang && f > 13; f -= .5) T.style.fontSize = f + 'px';
}
function tampilTeks(o, pindah, hening = 0) {
  $('#pilihan').hidden = true; document.body.classList.toggle('bersurat', o.t === 'surat'); const T = $('#teks'), s = $('#siapa');
  s.hidden = !o.siapa; s.textContent = o.siapa || ''; T.className = (o.siapa || o.t === 'surat' ? '' : 'narasi') + (o.teks.length > 165 ? ' panjang' : ''); memilih(false); $('#lanjut').className = ''; $('#lanjut').textContent = 'Lanjut';
  setTimeout(() => { if (M && C.op[M.p] === o) bicara(o); }, pindah ? 345 : 0); catat(o.t === 'surat' ? 'surat' : '', o.siapa, o.teks); $('#suara-teks').textContent = (o.siapa ? o.siapa + ': ' : '') + o.teks;
  $('#t-lewati').hidden = !S.baca[o.no]; S.baca[o.no] = 1;
  const laju = [18, 34, 62, 0][S.atur.cepat - 1]; clearInterval(ketik); clearTimeout(tunggu); siap = false; T.textContent = o.teks; muat();
  const selesai = () => { clearInterval(ketik); clearTimeout(tunggu); ketik = null; T.textContent = o.teks; siap = true; $('#lanjut').className = 'ya'; if (S.atur.otomatis) tunggu = setTimeout(() => { if (M && C.op[M.p] === o && S.atur.otomatis && !document.hidden) lanjut(); }, 1300 + o.teks.length * 42); };
  T.selesai = selesai; if (!laju && !hening) return selesai();
  const t0 = performance.now() + (pindah ? 350 : 0) + hening; T.innerHTML = `<span class="sembunyi">${esc(o.teks)}</span>`;
  ketik = setInterval(() => { const n = Math.max(0, Math.floor((performance.now() - t0) / 1000 * (laju || 1e5))); if (n >= o.teks.length) return selesai(); T.innerHTML = esc(o.teks.slice(0, n)) + `<span class="sembunyi">${esc(o.teks.slice(n))}</span>`; }, 30);
}
function lanjut() {
  if (!M || terkunci || $('#main').hidden || !$('#pilihan').hidden || !$('#bab').hidden || $('#jendela').open) return;
  if (!siap) return $('#teks').selesai?.(); Suara.main('klik'); M.p++; jalan();
}
function lewati() {  // maju sampai pilihan, bab baru, atau teks yang belum pernah dibaca
  if (terkunci || !$('#pilihan').hidden) return; const a = M; let o;
  for (let i = 0; i < 400; i++) { M.p++; terkunci = false; jalan(); o = C.op[M.p]; if (M !== a || !['teks', 'surat'].includes(o.t) || $('#t-lewati').hidden) break; }
  if (['teks', 'surat'].includes(o.t)) gambarPanggung(M.a);
}
const memilih = ya => { if (document.body.classList.toggle('memilih', ya) !== memilih.kini) { memilih.kini = ya; ukuran(); } };
function tampilPilihan(o) {
  clearInterval(ketik); clearTimeout(tunggu); siap = false; document.body.classList.remove('bersurat'); $('#siapa').hidden = true; const T = $('#teks'), dibuka = performance.now(); T.style.fontSize = ''; T.className = 'narasi'; T.textContent = o.teks; $('#suara-teks').textContent = o.teks; $('#lanjut').className = ''; $('#t-lewati').hidden = true;
  const K = $('#pilihan'); K.hidden = false; K.scrollTop = 0; memilih(true); K.innerHTML = ''; K.classList.remove('rapat'); K.setAttribute('aria-label', o.teks); K.focus({ preventScroll: true });
  TAMPAK(o, M.v).forEach((x, i) => {
    const b = document.createElement('button'), bisa = !x.syarat || benar(x.syarat, M.v); b.className = 'opsi'; b.style.animationDelay = i * .07 + 's'; b.disabled = !bisa; b.innerHTML = `<b>${esc(x.teks)}</b><span>${esc(bisa ? x.info : x.alasan)}</span>`;
    b.onclick = () => { if (terkunci || performance.now() - dibuka < jedaPilih) return; Suara.main('pilih'); K.hidden = true; catat('pilih', '', o.teks + ' ' + x.teks); M.p = C.label[x.ke]; M.akhir = { ke: x.ke, v: { ...M.v }, a: structuredClone(M.a), bab: M.bab }; memilih(false); $('#lanjut').focus({ preventScroll: true }); jalan(); }; K.append(b);
  });
  if (K.scrollHeight > K.clientHeight) K.classList.add('rapat');  // supaya semua pilihan terlihat tanpa digulir
}
function layarBab(o) {
  clearInterval(ketik); const b = $('#bab'); b.hidden = false; b.querySelector('b').textContent = o.bab; b.querySelector('h2').textContent = o.judul; b.querySelector('p').textContent = o.waktu; $('#suara-teks').textContent = `${o.bab}. ${o.judul}. ${o.waktu}.`; Suara.main('bab'); let sudah = false;
  const tutup = () => { if (sudah) return; sudah = true; clearTimeout(w); M.p++; b.hidden = true; b.onclick = null; jalan(); }, w = setTimeout(tutup, 3200); b.onclick = tutup; layarBab.tutup = tutup; layarBab.batal = () => { sudah = true; clearTimeout(w); b.hidden = true; };
}
const buka = id => { for (const x of ['main', 'judul', 'tamat']) $('#' + x).hidden = x !== id; };
function mulai(m) { sudahMulai = true; layarBab.batal?.(); Suara.mulai(); M = m; buka('main'); memilih(false); $('#lanjut').focus({ preventScroll: true }); $('#pilihan').hidden = true; if (M.a.musik) Suara.musik(M.a.musik); if (M.a.latar) gambarPanggung(M.a); jalan(); }
const baru = () => mulai({ p: 0, v: { ...AWAL }, a: {}, bab: 'prolog', riwayat: [] });
const keBab = id => mulai({ p: C.label[id], v: { ...AWAL, ...S.bab[id] }, a: {}, bab: id, riwayat: [] });
/* Akhir cerita dapat dibaca ulang jika pilihan terakhirnya masih menuju akhir yang sama dalam naskah ini */
const dapatDibaca = (id, k = S.akhir[id]) => {
  if (!(k?.ke in C.label)) return false;
  const v = { ...AWAL, ...k.v };
  for (let p = C.label[k.ke]; ; p++) { p = maju(C, p, v, () => { }); const o = C.op[p]; if (o.t === 'tamat') return o.a === id; if (o.t === 'pilih') return false; }
};
// Akhir dari naskah lama dibuang. Akhir sejati yang dahulu ditemukan lewat jalan yang lebih mudah harus ditemukan lagi.
const sahAkhir = (id, k) => id in AKHIR && (!AKHIR[id].bahagia || dapatDibaca(id, k));
for (const id in S.akhir) if (!sahAkhir(id, S.akhir[id])) delete S.akhir[id];
if (S.suasana === 'bahagia' && !Object.keys(S.akhir).some(id => AKHIR[id].bahagia)) S.suasana = Object.keys(S.akhir).length ? 'sedih' : '';
const bacaAkhir = id => { const k = structuredClone(S.akhir[id]); mulai({ p: C.label[k.ke], v: { ...AWAL, ...k.v }, a: k.a, bab: k.bab, riwayat: [], ulang: true }); };
const BAB = C.op.filter(o => o.t === 'bab');

// ---------- layar tamat dan judul ----------
const sebutan = id => AKHIR[id].bahagia ? 'True Ending' : `Ending ${Object.keys(AKHIR).indexOf(id) + 1}`;  // tidak menyebut sedih atau bahagia supaya isinya tidak bocor
function tamat(id) {
  const v = M.v, A = AKHIR[id], lama = S.akhir[id], ulang = M.ulang; clearTimeout(tunggu); if (!ulang) { S.akhir[id] = M.akhir || 1; S.main = null; } simpan(); if (!ulang) { S.suasana = A.bahagia ? 'bahagia' : 'sedih'; simpan(); } $('#tamat').classList.toggle('bahagia', !!A.bahagia); Suara.main(A.bahagia ? 'bab' : 'tamat'); Suara.hujan(false); const n = Object.keys(S.akhir).length, semua = Object.keys(AKHIR).length, babAkhir = M.bab; buka('tamat');
  $('#tamat main').innerHTML = `<div class="label">${sebutan(id)}${lama ? '' : ' (baru ditemukan)'}</div>${bingkai({ ...A.adegan, ...(id === 'kenalan' && (v.warga < 50 || v.tunggu && !v.bendungan) ? { latar: 'makan-kecil' } : {}) })}<h2 tabindex="-1">${esc(A.nama)}</h2>
    <p>${esc(A.sebab)}</p><p>${v.janji ? `Pada malam-malam yang paling sulit, Bubu pulang untuk makan malam ${v.janji} kali.` : 'Pada malam-malam yang paling sulit, Bubu tidak pernah sempat pulang untuk makan malam.'} ${n < semua ? `Masih ada ${semua - n} ending yang belum kamu temukan.` : 'Kamu sudah menemukan semua ending. Terima kasih sudah menemani Bubu dan Dudu.'}</p>
    <div class="jejak"><b>Keputusan yang membawamu ke sini</b><ul>${JEJAK.filter(([s]) => benar(s, v)).map(([, t]) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="baris"><button class="tombol utama" id="k-ulang" ${ulang ? 'hidden' : ''}>Ulangi Bab ${babAkhir.startsWith('bab5') ? 4 : babAkhir.slice(3)}</button><button class="tombol" id="k-galeri">Daftar Ending</button><button class="tombol" id="k-judul">Layar Judul</button></div>`;
  $('#k-ulang').onclick = () => keBab(babAkhir.startsWith('bab5') ? 'bab4' : babAkhir); $('#k-galeri').onclick = galeri; $('#k-judul').onclick = judul; $('#tamat h2').focus({ preventScroll: true }); $('#tamat').scrollTop = 0;
}
function judul() {
  sudahMulai = false; $('#pilihan').hidden = true; if (versiBaru) { terakhirCek = 0; cekVersi(); }  // pembaruan yang menunggu dipakai hanya jika server dapat dihubungi
  layarBab.batal?.(); clearInterval(ketik); clearTimeout(tunggu); M = null; buka('judul'); Suara.hujan(false); Suara.musik('hangat'); const ada = !!S.main, n = Object.keys(S.akhir).length, lengang = S.suasana === 'sedih';  // meja judul mengikuti akhir cerita yang terakhir ditemukan
  $('#judul').style.backgroundImage = `url(${G('s-makan')})`;
  $('#judul .tokoh').innerHTML = `<img alt="" style="height:86%;left:30%;bottom:8%" src="${G(lengang ? 'bubu-hitam-diam' : 'walikota-senang')}">${lengang ? '' : `<img alt="" style="height:86%;left:68%;bottom:8%" src="${G('dudu-rumah-senang')}">`}<img alt="" style="width:118%;left:50%;bottom:-20%" src="${G(lengang ? 'f-meja-dingin' : 'f-meja')}">`;
  $('#judul main').innerHTML = `<h1>Pulang, Bubu</h1><p>Satu kota membutuhkan Bubu. Di rumah, Dudu menunggu dengan dua mangkuk sup.</p>
    <button class="tombol utama" id="j-main">${ada ? 'Lanjutkan' : 'Mulai Bermain'}</button><div class="baris">${ada ? '<button class="tombol" id="j-baru">Mulai dari Awal</button>' : ''}${n ? '<button class="tombol" id="j-bab">Pilih Bab</button>' : ''}<button class="tombol" id="j-akhir">Ending (${n} dari ${Object.keys(AKHIR).length})</button><button class="tombol" id="j-atur">Pengaturan</button></div>`;
  $('#j-main').onclick = () => ada ? mulai(S.main) : baru(); if (ada) $('#j-baru').onclick = tanyaBaru; if (n) $('#j-bab').onclick = pilihBab; $('#j-akhir').onclick = galeri; $('#j-atur').onclick = pengaturan;
}

// ---------- jendela ----------
function jendela(nama, isi) { Suara.mulai(); const d = $('#jendela'); d.querySelector('h2').textContent = nama; const x = d.querySelector('.dalam'); x.id = ''; x.innerHTML = isi; x.scrollTop = 0; if (!d.open) d.showModal(); return x; }
const tutup = () => $('#jendela').close(); $('#tutup').onclick = tutup; $('#jendela').onclick = e => { if (e.target === $('#jendela')) tutup(); };
function galeri() {
  const n = Object.keys(S.akhir).length;
  jendela('Daftar Ending', `<p>${n === Object.keys(AKHIR).length ? 'Kamu sudah menemukan semua ending.' : n ? 'Petunjuk pada kartu yang masih terkunci membantumu menemukan ending lainnya.' : 'Cerita ini memiliki tujuh ending dan satu True Ending. Pilihanmu menentukan ending yang kamu temukan.'}</p><div class="galeri">${Object.entries(AKHIR).map(([id, a], i) => S.akhir[id] ? `<div class="kartu${a.bahagia ? ' bahagia' : ''}">${bingkai(a.adegan)}<span>${sebutan(id)}</span><b>${esc(a.nama)}</b>${dapatDibaca(id) ? `<button class="bulat" data-baca="${id}">Baca Lagi</button>` : '<span>Sudah ditemukan</span>'}</div>` : `<div class="kartu belum"><img alt="" src="${G('b-gembok')}"><b>${sebutan(id)}</b><span>${n ? esc(a.petunjuk) : 'Belum ditemukan'}</span></div>`).join('')}</div>`);
  for (const b of document.querySelectorAll('[data-baca]')) b.onclick = () => { tutup(); bacaAkhir(b.dataset.baca); };
}
function pilihBab() {
  const x = jendela('Pilih Bab', '<p>Setiap bab dimulai dengan keputusan yang kamu buat ketika terakhir kali mencapai bab itu. Permainan yang sedang tersimpan akan diganti.</p>'), ada = BAB.filter(b => S.bab[b.id] && (!b.id.startsWith('bab5')));
  for (const b of ada) { const t = document.createElement('button'); t.className = 'tombol'; t.textContent = `${b.bab}: ${b.judul}`; t.onclick = () => { tutup(); b.id === 'prolog' ? baru() : keBab(b.id); }; x.append(t); }
}
function tanyaBaru() { const x = jendela('Mulai dari Awal?', '<p>Permainan yang tersimpan akan dihapus. Ending yang sudah kamu temukan tetap tersimpan.</p><div class="baris"><button class="tombol utama">Mulai dari Awal</button><button class="tombol">Batal</button></div>'), [a, b] = x.querySelectorAll('button'); a.onclick = () => { tutup(); baru(); }; b.onclick = tutup; }
const LAJU = ['lambat', 'sedang', 'cepat', 'langsung tampil'];
function pengaturan() {
  const A = S.atur, x = jendela('Pengaturan', `<label class="atur">Musik<input type="range" min="0" max="1" step=".05" data-k="musik" value="${A.musik}"></label><label class="atur">Efek suara<input type="range" min="0" max="1" step=".05" data-k="efek" value="${A.efek}"></label>
    <label class="atur"><span>Kecepatan teks: <b id="laju">${LAJU[A.cepat - 1]}</b></span><input type="range" min="1" max="4" step="1" data-k="cepat" value="${A.cepat}"></label><label class="atur">Lanjut otomatis<input type="checkbox" data-k="otomatis" ${A.otomatis ? 'checked' : ''}></label><label class="atur">Ukuran teks<input type="range" min=".85" max="1.2" step=".05" data-k="huruf" value="${A.huruf}"></label><p id="contoh" style="font-size:calc(21px * var(--huruf))">Supnya tinggal dihangatkan.</p><button class="tombol" id="penuh">Layar Penuh</button>`);
  x.oninput = e => { const t = e.target; A[t.dataset.k] = t.type === 'checkbox' ? t.checked : +t.value; x.querySelector('#laju').textContent = LAJU[A.cepat - 1]; terapkan(); simpan(); }; const p = x.querySelector('#penuh'); if (!document.documentElement.requestFullscreen) p.hidden = true; p.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
}
const terapkan = () => { document.documentElement.style.setProperty('--huruf', S.atur.huruf); Suara.volume(S.atur.musik, S.atur.efek); };
function riwayat() { const x = jendela('Riwayat', M.riwayat.map(([k, s, t]) => `<p class="${k}">${s ? `<b>${esc(s)}</b><br>` : ''}${k === 'surat' ? `<i>${esc(t)}</i>` : esc(t)}</p>`).join('')); x.id = 'riwayat'; x.scrollTop = x.scrollHeight; }
function tokohCerita() {  // hanya tokoh yang sudah pernah muncul, supaya ceritanya tidak bocor
  const sampai = Math.max(0, ...Object.keys(S.bab).map(id => C.label[id] || 0)), kenal = new Set(['Bubu', 'Dudu', ...C.op.slice(0, sampai).map(o => o.siapa), ...(M?.riwayat || []).map(r => r[1])]), semua = Object.keys(S.akhir).length > 0;
  jendela('Tokoh', ORANG.filter(([, n]) => semua || kenal.has(n)).map(([g, n, k]) => `<div class="orang"><img alt="" src="${G(g + '-diam')}"><p><b>${n}</b><br>${k}</p></div>`).join(''));
}
function menu() {
  const x = jendela('Menu', `<p><b>Warga</b> menunjukkan kepercayaan warga kepada Bubu. <b>Kas</b> menunjukkan uang kota. <b>Makan malam</b> menunjukkan berapa kali Bubu memilih pulang pada malam yang sulit. Ketiganya dapat mengubah jalan cerita.</p><p>${tersimpan ? 'Permainan tersimpan secara otomatis.' : 'Browser ini tidak mengizinkan penyimpanan. Kemajuanmu akan hilang setelah halaman ditutup.'}</p>`);
  for (const [t, f] of [['Lanjutkan', tutup], ['Riwayat', riwayat], ['Tokoh', tokohCerita], ['Daftar Ending', galeri], ['Pengaturan', pengaturan], ['Layar Judul', () => { tutup(); judul(); }]]) { const b = document.createElement('button'); b.className = 'tombol'; b.textContent = t; b.onclick = f; x.append(b); }
}
$('#kotak').onclick = P.onclick = lanjut; $('#t-menu').onclick = menu; $('#t-lewati').onclick = lewati;
addEventListener('keydown', e => {
  if ($('#jendela').open) return; if (e.repeat && e.key === 'Enter') return e.preventDefault();  // menahan Enter tidak boleh melompati teks
  if (e.key === 'Escape' && M) return e.preventDefault(), menu();
  if (!$('#bab').hidden && [' ', 'Enter'].includes(e.key)) return e.preventDefault(), layarBab.tutup();
  if (M && !$('#pilihan').hidden && /^[1-4]$/.test(e.key)) return $('#pilihan').children[e.key - 1]?.click();
  if ([' ', 'Enter'].includes(e.key) && !e.repeat && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); lanjut(); }
});
addEventListener('click', () => Suara.mulai(), true);  // juga menghidupkan kembali suara setelah panggilan telepon
const lanjutkanOtomatis = () => { if (M && siap && S.atur.otomatis) $('#teks').selesai(); };
$('#jendela').addEventListener('close', () => { lanjutkanOtomatis(); if (M && !$('#main').hidden) setTimeout(() => ($('#pilihan').hidden ? $('#lanjut') : $('#pilihan')).focus({ preventScroll: true })); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) lanjutkanOtomatis(); });
terapkan(); judul();
// muat gambar lebih awal supaya pergantian adegan tidak berkedip
addEventListener('load', () => { const n = new Set(); for (const o of C.op) { if (o.t === 'latar') n.add('s-' + o.a.split(' ')[0]); if (o.t === 'depan' && o.a !== '-') n.add('f-' + o.a); if (o.t === 'benda' && o.a !== '-') n.add('b-' + o.a); if (o.t === 'tokoh') for (const m of o.a.matchAll(/=(\S+):/g)) for (const r of ['diam', 'kedip', 'senang', 'sedih', 'pejam']) n.add(m[1] + '-' + r); } const a = [...n], ambil = () => { const x = a.shift(); if (x) { const g = new Image(); g.onload = g.onerror = ambil; g.src = G(x); } }; for (let i = 0; i < 6; i++) ambil(); });
