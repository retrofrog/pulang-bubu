// Memeriksa bahasa, gambar, dan semua cabang cerita: node alat/uji.js
// Aturan bahasa ada di D:/Projects/CLAUDE.md
const fs = require('fs'), path = require('path'), akar = path.join(__dirname, '..');
const { AWAL, baca, maju, TAMPAK, benar } = require('../mesin.js'), { AKHIR, JEJAK, NASKAH } = require('../naskah.js');
const salah = [];
// 1. Kata tidak baku dan tanda pisah panjang
const TIDAK_BAKU = /\b(nggak|enggak|ngga|gak|ga|cuma|cuman|(?<!terima )kasih|makasih|bikin|gimana|aja|udah|banget|amat|kayak|gini|gitu|bareng|beneran|pake|mikir|yuk|yah|ah|nih|tuh|dong|sih|deh|kok|lho|jualan|ngopi|ending|HP|resign|kepo|viral|deal|tapi|dulu|bakal|capek|kelamaan|kemahalan|medsos|komplain|buru-buru|oke|bilang|kalo|pengen|pingin|ngerti|ngomong|nanya|dikit|entar|kentongan|resiko|analisa|sekedar|merubah|jam (?:satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh|sebelas|\d))\b|[—–]/gi;
for (const f of ['naskah.js', 'game.js', 'index.html', 'README.md']) {
  if (!fs.existsSync(path.join(akar, f))) { salah.push('Berkas hilang: ' + f); continue; }
  fs.readFileSync(path.join(akar, f), 'utf8').replace(/<style[\s\S]*?<\/style>|\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')).split('\n').forEach((b, i) => { for (const m of b.matchAll(TIDAK_BAKU)) salah.push(`${f}:${i + 1}: "${m[0]}" di "${b.trim().slice(Math.max(0, m.index - 30), m.index + 40)}"`); });
}
// Bubu adalah wali kota, jadi istilah kenegaraan tidak boleh tersisa
for (const f of ['naskah.js', 'index.html', 'README.md']) fs.readFileSync(path.join(akar, f), 'utf8').split('\n').forEach((b, i) => { for (const m of b.matchAll(/presiden|istana|(?<!luar )negeri|negara|gubernur|menteri|rakyat|walikota(?=[ .,?!])/gi)) salah.push(`${f}:${i + 1}: istilah "${m[0]}"`); });
// 2. Semua cabang: setiap keadaan unik dikunjungi satu kali
const C = baca(NASKAH), berkas = new Set(fs.readdirSync(path.join(akar, 'gambar'))), ada = n => berkas.has(n + '.webp'), kunjung = new Set(), sampai = {}, opDilihat = new Set(), terkunci = {};
for (const { adegan: a } of Object.values(AKHIR)) for (const g of ['s-' + a.latar, ...(a.depan ? ['f-' + a.depan] : []), ...Object.values(a.tokoh).map(t => t.join('-'))]) if (!ada(g)) salah.push('Gambar hilang: ' + g);
// setiap angka harus memengaruhi cerita, bukan hanya dicatat
const dibaca = C.op.flatMap(o => [o.syarat || '', ...(o.opsi || []).flatMap(x => [x.tampil || '', x.syarat || ''])]).join(' ');
for (const k in AWAL) if (!new RegExp(`\\b${k}\\b`).test(dibaca)) salah.push('Pilihan tanpa akibat: ' + k);
for (const [s] of JEJAK) benar(s, AWAL);
const awalan = { Bubu: /^(walikota|bubu)/, Dudu: /^dudu/, Sekar: /^sekar/, Kiki: /^kiki/, 'Dokter Laras': /^dokter/, 'Pak Tirta': /^kakek/, 'Pak Gembul': /^keuangan/, 'Pak Senin': /^senin/ };
const tumpuk = [[0, { ...AWAL }, {}, '', 0]]; let terpanjang = 0, pilihanMaks = 0;
while (tumpuk.length) {
  let [p, v, tokoh, jejak, n] = tumpuk.pop(); const k = p + JSON.stringify(v); if (kunjung.has(k)) continue; kunjung.add(k);
  for (; ;) {
    p = maju(C, p, v, o => {
      opDilihat.add(o.no); const a = (o.a || '').split(' ');
      if (o.t === 'latar') { tokoh = {}; if (!ada('s-' + a[0])) salah.push('Gambar hilang: s-' + a[0]); }
      if (o.t === 'depan' && a[0] !== '-' && !ada('f-' + a[0])) salah.push('Gambar hilang: f-' + a[0]);
      if (o.t === 'benda' && a[0] !== '-' && !ada('b-' + a[0])) salah.push('Gambar hilang: b-' + a[0]);
      if (o.t === 'tokoh') { tokoh = {}; for (const x of a) { const m = x.match(/^(kiri|tengah|kanan)=(.+):(\w+)$/); if (!m) { salah.push('Tokoh salah tulis: ' + o.a); continue; } tokoh[m[1]] = m[2]; if (!ada(`${m[2]}-${m[3]}`)) salah.push(`Gambar hilang: ${m[2]}-${m[3]}`); } }
      if (!['latar', 'depan', 'benda', 'tokoh', 'musik', 'suara', 'atur', 'jeda'].includes(o.t)) salah.push('Perintah tidak dikenal: ' + o.t);
    });
    const o = C.op[p]; opDilihat.add(p); n++;
    if (o.siapa) { const t = Object.values(tokoh).find(x => awalan[o.siapa].test(x)); if (o.raut && !t) salah.push(`${o.siapa} berbicara tanpa terlihat: "${o.teks}"`); if (t && o.raut && !ada(`${t}-${o.raut}`)) salah.push(`Gambar hilang: ${t}-${o.raut}`); }
    if (o.teks && o.teks.length > 230) salah.push(`Terlalu panjang (${o.teks.length}): ${o.teks}`);
    if (o.t === 'tamat') { (sampai[o.a] ||= []).push(jejak); terpanjang = Math.max(terpanjang, n); pilihanMaks = Math.max(pilihanMaks, jejak.length); break; }
    if (o.t === 'pilih') {
      const op = TAMPAK(o, v); if (op.length < 2) salah.push('Pilihan kurang dari dua: ' + o.teks);
      op.forEach((x, i) => { if (x.syarat && !benar(x.syarat, v)) { terkunci[x.teks] = (terkunci[x.teks] || 0) + 1; return; } tumpuk.push([C.label[x.ke], { ...v }, { ...tokoh }, jejak + (i + 1), n]); if (!(x.ke in C.label)) salah.push('Label hilang: ' + x.ke); });
      break;
    }
    p++;
  }
}
for (const id in AKHIR) if (!sampai[id]) salah.push('Akhir cerita tidak dapat dicapai: ' + id);
C.op.forEach((o, i) => { if (!opDilihat.has(i) && o.t !== 'ke') salah.push(`Tidak pernah tampil: ${o.t} ${o.teks || o.a || ''}`); });
console.log('Jalur ke setiap akhir cerita:', Object.fromEntries(Object.entries(sampai).map(([k, a]) => [k, `${a.length} (contoh ${a[0]})`])));
console.log(`Keadaan unik ${kunjung.size}, layar terbanyak dalam satu permainan ${terpanjang}, pilihan terbanyak ${pilihanMaks}, pilihan terkunci`, terkunci);
console.log(salah.length ? 'GAGAL\n' + [...new Set(salah)].join('\n') : 'SEMUA LOLOS');
process.exit(salah.length ? 1 : 0);
