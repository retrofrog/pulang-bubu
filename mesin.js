/* Membaca naskah dan menjalankan cerita tanpa tampilan. Dipakai oleh game.js dan alat/uji.js. */
const AWAL = { warga: 50, kas: 60, janji: 0, berjanji: 0, bendungan: 0, rs: 0, beras: 0, utang: 0, m1: 0, m2: 0, m3: 0, sungai: '', tirta: 1, pidato: '', izin: 0, aturan: '', cepat: 0, tahu: 0, beli: 0, siar: 0, jalur: '', paksa: 0, tunggu: 0, jujur: 0 };
const ALAMI = new Set(['warga', 'kas']);
const _fungsi = {};
function benar(syarat, v) {
  const f = _fungsi[syarat] ||= new Function('v', `with (v) { return !!(${syarat}) }`);
  return f({ ...v, antri: !!v.cepat && v.aturan !== 'akhir' });  // antri: nomor Dudu masih mendapat obat
}
function baca(naskah) {
  const op = [], label = {};
  for (let b of naskah.split('\n')) {
    b = b.trim(); if (!b || b.startsWith('//')) continue;
    let m, syarat = '';
    if (m = b.match(/^== (\S+)(?: \| (.+?) \| (.+?) \| (.+))?$/)) { label[m[1]] = op.length; if (m[2]) op.push({ no: op.length, t: 'bab', id: m[1], bab: m[2], judul: m[3], waktu: m[4] }); continue; }
    if (m = b.match(/^\{(.+?)\} (.*)$/)) [, syarat, b] = m;
    let o;
    if (m = b.match(/^@jika (.+) -> (\S+)$/)) o = { t: 'ke', ke: m[2] }, syarat = m[1];
    else if (m = b.match(/^@(\S+) ?(.*)$/)) o = m[1] === 'ke' ? { t: 'ke', ke: m[2] } : { t: m[1], a: m[2] };
    else if (b.startsWith('? ')) o = { t: 'pilih', teks: b.slice(2), opsi: [] };
    else if (m = b.match(/^\* (?:\{(.+?)\} )?(.+?) \| (.+?)(?: \[(.+?) ~ (.+?)\])? -> (\S+)$/)) { op.at(-1).opsi.push({ tampil: m[1], teks: m[2], info: m[3], syarat: m[4], alasan: m[5], ke: m[6] }); continue; }
    else if (b.startsWith('~ ')) o = { t: 'surat', teks: b.slice(2) };
    else if (m = b.match(/^((?:Bubu|Dudu|Sekar|Kiki|Dokter Laras|Pak Tirta|Pak Gembul|Pak Senin))(?: \((\w+)\))?: (.+)$/)) o = { t: 'teks', siapa: m[1], raut: m[2], teks: m[3] };
    else o = { t: 'teks', teks: b };
    if (syarat) o.syarat = syarat;
    o.no = op.length; op.push(o);
  }
  return { op, label };
}
function atur(v, a) {  // mengembalikan perubahan angka untuk ditampilkan
  const ubah = {};
  for (const x of a.split(/\s+/)) {
    const m = x.match(/^(\w+)([+=-])(.+)$/); let n = m[3].startsWith("'") ? m[3].slice(1, -1) : Number(m[3]);
    if (m[2] === '=') v[m[1]] = n;
    else { const lama = v[m[1]]; v[m[1]] = lama + (m[2] === '+' ? n : -n); if (ALAMI.has(m[1])) v[m[1]] = Math.max(0, Math.min(100, v[m[1]])); ubah[m[1]] = v[m[1]] - lama; }
  }
  return ubah;
}
const TAMPAK = (o, v) => o.opsi.filter(x => !x.tampil || benar(x.tampil, v));
/* Maju dari posisi p sampai ada yang perlu dilihat pemain. lihat(op) dipanggil untuk setiap perintah panggung. */
function maju(C, p, v, lihat) {
  for (; ; p++) {
    const o = C.op[p]; if (!o) throw new Error('Naskah habis tanpa akhir cerita');
    if (o.syarat && !benar(o.syarat, v)) continue;
    if (o.t === 'ke') { if (!(o.ke in C.label)) throw new Error('Label tidak ada: ' + o.ke); p = C.label[o.ke] - 1; continue; }
    if (o.t === 'atur') { lihat(o, atur(v, o.a)); continue; }
    if (['bab', 'teks', 'surat', 'pilih', 'tamat'].includes(o.t)) return p;
    lihat(o);
  }
}
if (typeof module !== 'undefined') module.exports = { AWAL, baca, benar, atur, maju, TAMPAK };
