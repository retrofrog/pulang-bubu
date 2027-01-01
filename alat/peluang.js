// Peluang setiap akhir cerita, untuk pemain yang memilih acak dan pemain yang berniat baik: node alat/peluang.js
const { AWAL, baca, maju, TAMPAK, benar } = require('../mesin.js'), { AKHIR, NASKAH } = require('../naskah.js'), C = baca(NASKAH);
// pemain berniat baik lebih sering memilih jujur, adil, dan pulang, tetapi tidak selalu
const BAIK = ['b1_bendungan', 'b1_rs', 'b1_beras', 'b1_tolak', 'b1_pulang', 'b2_ungsi', 'b2_pulang', 'b2_maaf', 'b3_antre', 'b3_akhir', 'b3_pulang', 'b3_dokter', 'b4_beli', 'b4_patuh', 'b4_siar', 'a_pulang', 'a_jalan_mohon', 'a_dosis_jujur', 'a_kaca'];
for (const [nama, niat] of [['acak', 1], ['berniat baik', 3]]) {
  const n = {}, N = 30000;
  for (let i = 0; i < N; i++) for (let p = 0, v = { ...AWAL }; ;) {
    p = maju(C, p, v, () => { }); const o = C.op[p]; if (o.t === 'tamat') { n[o.a] = (n[o.a] || 0) + 1; break; } if (o.t !== 'pilih') { p++; continue; }
    const a = TAMPAK(o, v).filter(x => !x.syarat || benar(x.syarat, v)), w = a.map(x => BAIK.includes(x.ke) ? niat : 1); let r = Math.random() * w.reduce((x, y) => x + y); p = C.label[a[w.findIndex(x => (r -= x) < 0)].ke];
  }
  const persen = id => ((n[id] || 0) / N * 100).toFixed(1) + '%', bahagia = Object.keys(AKHIR).filter(k => AKHIR[k].bahagia);
  console.log(`Pemain ${nama}: akhir bahagia ${(bahagia.reduce((x, k) => x + (n[k] || 0), 0) / N * 100).toFixed(0)}%`, Object.fromEntries(Object.keys(AKHIR).map(k => [k, persen(k)])));
}
