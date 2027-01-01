// Dijalankan di konsol browser saat game terbuka. Mengukur semua teks dan pilihan pada ukuran layar ini,
// lalu memainkan cerita lewat tombol sungguhan sampai semua akhir cerita ditemukan.
(async () => {
  const simpanan = localStorage.getItem('pulang-bubu'), simpananS = structuredClone(S), salah = new Set(), tunggu = ms => new Promise(r => setTimeout(r, ms)); S.atur.cepat = 4; S.atur.otomatis = false; jedaPilih = 0; const galat = e => salah.add('Galat: ' + e.message); addEventListener('error', galat);
  const main = (id, v = {}) => { M = { p: C.label[id], v: { ...AWAL, ...v }, a: {}, bab: 'bab1', riwayat: [] }; buka('main'); $('#pilihan').hidden = true; jalan(); if (!$('#bab').hidden) layarBab.tutup(); };
  main('bab1');
  for (const huruf of [S.atur.huruf, 1.2]) {  // ukuran teks pemain, lalu ukuran terbesar
  document.documentElement.style.setProperty('--huruf', huruf);
  for (const o of C.op) {
    if (o.t === 'teks' || o.t === 'surat') { tampilTeks(o); const t = $('#teks').getBoundingClientRect(), k = $('#kotak').getBoundingClientRect(), s = $('#lanjut').getBoundingClientRect(); if (t.top < k.top + 12 || t.bottom > s.top + 16) salah.add(`Teks melebihi kotak (${Math.round(t.height)} dari ${Math.round(k.height)}): ${o.teks.slice(0, 50)}`); }
    if (o.t === 'pilih') for (const [cepat, kas] of [[0, 0], [0, 60], [1, 0], [1, 60]]) { M.v.cepat = cepat; M.v.kas = kas; tampilPilihan(o); await tunggu(2); const K = $('#pilihan'); if (K.scrollHeight > K.clientHeight + 2 && innerHeight > 340 && huruf < 1.2) salah.add(`Pilihan perlu digulir (${K.scrollHeight} dari ${K.clientHeight}): ${o.teks}`); }
  }
  }
  terapkan(); jedaPilih = 450; main('b1_malam'); tampilPilihan(C.op.find(o => o.t === 'pilih')); terkunci = false; $('.opsi').click(); if ($('#pilihan').hidden) salah.add('Ketukan terlalu cepat tetap memilih'); jedaPilih = 0;
  M.v.warga = M.v.kas = 100; M.v.janji = 4; angka(); $('#t-lewati').hidden = false;  // baris atas pada keadaan terpanjang
  for (const e of document.querySelectorAll('#atas .ukur, #atas button')) { const r = e.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth) salah.add(`Terpotong di tepi layar: ${e.id} (${Math.round(r.right)} dari ${innerWidth})`); }
  const temu = {}; let kali = 0; const t0 = Date.now();
  while (Object.keys(temu).length < Object.keys(AKHIR).length && Date.now() - t0 < 40000) {
    judul(); kali++; S.main = null; judul(); $('#j-main').click(); const jalur = kali === 1 ? [...'2311111221121'] : [];  // akhir sejati terlalu jarang ditemukan secara acak
    for (let i = 0; i < 500; i++) {
      terkunci = false; if (!$('#bab').hidden) { $('#bab').click(); continue; }
      if (!$('#tamat').hidden) { temu[$('#tamat h2').textContent] = 1; break; }
      if (!$('#pilihan').hidden) { const b = [...document.querySelectorAll('.opsi:not(:disabled)')]; b[jalur.length ? jalur.shift() - 1 : Math.floor(Math.random() * b.length)].click(); } else $('#kotak').click();
      if (i % 50 === 0) await tunggu(0);
    }
  }
  for (const g of document.images) if (g.complete && !g.naturalWidth) salah.add('Gambar rusak: ' + g.src);
  removeEventListener('error', galat); simpanan ? localStorage.setItem('pulang-bubu', simpanan) : localStorage.removeItem('pulang-bubu'); S = simpananS; jedaPilih = 450; terapkan(); judul();
  return JSON.stringify({ layar: innerWidth + 'x' + innerHeight, permainan: kali, akhir: Object.keys(temu), salah: [...salah].slice(0, 12), jumlahSalah: salah.size });
})()
