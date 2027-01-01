// Mencetak cerita sesuai urutan yang dilihat pemain: node alat/baca.js 2322323232212 [awal]
// Setiap angka adalah nomor pilihan. Nomor pilihan dihitung dari pilihan yang tampil.
const { AWAL, baca, benar, maju, TAMPAK } = require('../mesin.js'), { NASKAH } = require('../naskah.js');
const C = baca(NASKAH), v = { ...AWAL }, pilih = [...(process.argv[2] || '1')]; let p = 0;
const cetak = process.argv[3] ? (() => { let mulai = false; return s => { if (s.includes(process.argv[3])) mulai = true; if (mulai) console.log(s); }; })() : s => console.log(s);
for (; ;) {
  p = maju(C, p, v, o => { if (o.t === 'latar') cetak(`   [${o.a}]`); }); const o = C.op[p];
  if (o.t === 'tamat') { cetak('TAMAT: ' + o.a); break; }
  if (o.t === 'pilih') { const x = TAMPAK(o, v)[(pilih.shift() || 1) - 1]; if (!x || x.syarat && !benar(x.syarat, v)) { console.log('PILIHAN TIDAK TERSEDIA pada: ' + o.teks); process.exit(1); } cetak(`? ${o.teks} => ${x.teks}`); p = C.label[x.ke]; continue; }
  cetak(o.t === 'bab' ? `\n== ${o.bab}: ${o.judul} (${o.waktu})` : (o.siapa ? o.siapa + ': ' : o.t === 'surat' ? '~ ' : '') + o.teks); p++;
}
