/* Musik kotak dan efek suara. Semuanya dibuat langsung di browser, tanpa berkas suara. */
const Suara = (() => {
  let ac, musik, efek, gema, hujanG, hujanS, nada = '', langkah = 0, jadwal = 0, jam, volMusik = .6, volEfek = .7;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  // Setiap suasana: tempo (detik per ketukan), satu akor untuk delapan ketukan, dan melodi. 0 berarti diam.
  const LAGU = {
    hangat: { d: .36, akor: [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59], [48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59], [41, 48, 57], [43, 50, 59], [40, 47, 55], [45, 52, 60], [41, 48, 57], [43, 50, 59], [48, 55, 64], [48, 55, 60]],
      lagu: [76, 0, 79, 0, 84, 83, 79, 0, 76, 0, 72, 0, 74, 76, 72, 0, 69, 0, 72, 0, 77, 76, 72, 0, 74, 0, 71, 0, 67, 0, 0, 0,
        76, 0, 79, 0, 84, 83, 79, 0, 81, 0, 76, 0, 72, 0, 76, 0, 77, 0, 76, 72, 69, 0, 72, 0, 74, 0, 0, 79, 74, 0, 0, 0,
        81, 0, 0, 84, 81, 0, 77, 0, 79, 0, 0, 83, 79, 0, 74, 0, 76, 0, 79, 0, 83, 0, 79, 0, 76, 0, 72, 0, 69, 0, 0, 0,
        77, 0, 76, 0, 72, 0, 69, 0, 71, 0, 74, 0, 79, 0, 77, 0, 76, 0, 0, 74, 72, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    // bagian tengah mengulang lagu 'hangat' dengan pelan, sebagai kenangan
    sedih: { d: .52, akor: [[45, 52, 60], [41, 48, 57], [48, 55, 64], [43, 50, 59], [45, 52, 60], [41, 48, 57], [38, 45, 53], [40, 47, 56], [48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]],
      lagu: [76, 0, 0, 72, 71, 0, 69, 0, 72, 0, 0, 69, 65, 0, 0, 0, 67, 0, 72, 0, 76, 0, 74, 72, 71, 0, 0, 67, 74, 0, 0, 0,
        76, 0, 0, 72, 71, 0, 69, 0, 81, 0, 79, 77, 76, 0, 72, 0, 74, 0, 0, 77, 76, 0, 74, 0, 71, 0, 0, 0, 68, 0, 0, 0,
        76, 0, 79, 0, 84, 0, 83, 79, 76, 0, 0, 0, 72, 0, 0, 0, 69, 0, 72, 0, 77, 0, 76, 72, 74, 0, 0, 0, 71, 0, 0, 0] },
    tegang: { d: .4, akor: [[38, 45, 53], [38, 46, 55], [36, 43, 51], [37, 45, 52], [38, 45, 53], [34, 41, 50], [43, 50, 58], [37, 45, 52]],
      lagu: [0, 0, 62, 0, 0, 65, 0, 0, 0, 0, 62, 0, 0, 67, 65, 0, 0, 0, 60, 0, 0, 63, 0, 0, 0, 0, 61, 0, 64, 0, 0, 0,
        69, 0, 0, 65, 0, 0, 62, 0, 70, 0, 0, 69, 0, 0, 65, 0, 67, 0, 0, 70, 0, 0, 67, 0, 69, 0, 0, 0, 61, 0, 0, 0] },
    sunyi: { d: .62, keras: 1.5, akor: [[45, 52], [45, 53], [43, 50], [45, 52], [41, 48], [43, 50], [40, 47], [45, 52]],
      lagu: [0, 0, 0, 76, 0, 0, 0, 0, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 74, 0, 0, 0, 0, 0, 0, 0, 69, 0, 0, 0, 0,
        0, 0, 0, 77, 0, 76, 0, 0, 0, 0, 0, 74, 0, 0, 0, 0, 0, 0, 0, 71, 0, 72, 0, 0, 0, 0, 0, 69, 0, 0, 0, 0] },
  };
  function mulai() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => { }); return; }
    const K = window.AudioContext || window.webkitAudioContext; if (!K) return; ac = new K();
    const akhir = ac.createDynamicsCompressor(); akhir.threshold.value = -9; akhir.ratio.value = 8; akhir.attack.value = .004; akhir.connect(ac.destination);  // mencegah suara pecah
    musik = ac.createGain(); efek = ac.createGain(); gema = ac.createDelay(1); gema.delayTime.value = .31; const b = ac.createGain(); b.gain.value = .32;
    musik.connect(akhir); musik.connect(gema); gema.connect(b); b.connect(gema); b.connect(akhir); efek.connect(akhir);
    const n = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    hujanS = n; const s = ac.createBufferSource(); s.buffer = n; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .4; hujanG = ac.createGain(); hujanG.gain.value = 0; s.connect(f); f.connect(hujanG); hujanG.connect(efek); s.start();
    volume(); jadwal = ac.currentTime + .1; jam = setInterval(isi, 200);
  }
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });  // diam saat game tidak terlihat
  function volume(m, e) { if (m != null) volMusik = m; if (e != null) volEfek = e; if (ac) { musik.gain.value = volMusik * 1.5; efek.gain.value = volEfek * 1.9; } }
  function bunyi(n, t, lama, keras, tuju, jenis = 'sine') {
    for (const [k, v] of [[1, 1], [3, .16], [5.4, .05]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = jenis; o.frequency.value = hz(n) * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(keras * v, t + .012); g.gain.exponentialRampToValueAtTime(.0004, t + lama / k ** .5); o.connect(g); g.connect(tuju); o.start(t); o.stop(t + lama); }
  }
  function isi() {
    if (!ac || ac.state !== 'running' || document.hidden) { if (ac) jadwal = Math.max(jadwal, ac.currentTime + .1); return; }
    while (jadwal < ac.currentTime + .6) {
      const L = LAGU[nada]; if (L) {
        const i = langkah % L.lagu.length, a = L.akor[i >> 3], k = (L.keras || 1) * (.86 + Math.random() * .2); if (i % 8 === 0) a.forEach((n, j) => bunyi(n, jadwal + j * .05, L.d * 8, .15 * k, musik)); else if (nada !== 'sunyi' && i % 2 === 0) bunyi(a[(i >> 1) % a.length] + 12, jadwal, L.d * 3, .05, musik);
        if (L.lagu[i]) bunyi(L.lagu[i], jadwal, L.d * 5, .17 * k, musik); jadwal += L.d;
      } else jadwal += .3;
      langkah++;
    }
  }
  function desis(t, lama, frek, keras) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hujanS; s.loop = true; f.type = 'lowpass'; f.frequency.value = frek; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(keras, t + lama * .08); g.gain.exponentialRampToValueAtTime(.001, t + lama); s.connect(f); f.connect(g); g.connect(efek); s.start(t); s.stop(t + lama); }
  const EFEK = {
    klik: t => bunyi(84, t, .12, .1, efek), pilih: t => { bunyi(72, t, .3, .16, efek); bunyi(79, t + .08, .4, .16, efek); },
    guntur: t => { desis(t, 2.8, 260, 2.2); desis(t + .12, .6, 700, .8); desis(t + .9, 1.6, 180, 1.6); }, telepon: t => { for (const g of [0, .9]) for (let i = 0; i < 9; i++) bunyi(i % 2 ? 84 : 88, t + g + i * .05, .09, .12, efek); },
    bab: t => [60, 64, 67, 72].forEach((n, i) => bunyi(n, t + i * .13, 1.6, .15, efek)), tamat: t => [72, 71, 67, 64, 60].forEach((n, i) => bunyi(n, t + i * .42, 2.6, .17, efek)),
  };
  return { mulai, volume, musik: n => { if (n !== nada) { nada = n; langkah = 0; } }, hujan: ya => { if (ac) hujanG.gain.setTargetAtTime(ya ? .09 : 0, ac.currentTime, .5); }, main: n => { if (ac && ac.state === 'running' && EFEK[n]) EFEK[n](ac.currentTime + .01); } };
})();
