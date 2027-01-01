# Pulang, Bubu

## ▶ [Mainkan di browser](https://retrofrog.github.io/pulang-bubu/)

[![Layar judul: klik untuk bermain](gambar/sampul.jpg)](https://retrofrog.github.io/pulang-bubu/)

Game cerita dengan pilihan. Bubu si panda terpilih menjadi Wali Kota Bening. Setiap malam, Dudu, suaminya, menunggu di rumah dengan dua mangkuk sup. Cerita ini memiliki delapan akhir: tujuh yang sedih dan satu akhir sejati yang bahagia. Akhir sejati hanya terbuka jika hampir semua keputusan Bubu tepat.

Buka tautan di atas, atau buka `index.html` di browser. Game ini tidak perlu dipasang dan dapat dimainkan di komputer maupun ponsel.

## Cara bermain

- Tekan layar, spasi, atau Enter untuk melanjutkan cerita.
- Tekan salah satu pilihan, atau gunakan tombol 1 sampai 3.
- Perhatikan kepercayaan warga, kas kota, dan jumlah makan malam Bubu bersama Dudu. Ketiganya memengaruhi cerita.
- Tekan Esc atau Menu untuk membuka riwayat, daftar akhir cerita, dan pengaturan.
- Akhir cerita yang sudah ditemukan dapat dibaca lagi dari daftar Akhir Cerita.
- Di Pengaturan, kamu dapat menyalakan lanjut otomatis dan mengubah kecepatan serta ukuran teks.
- Tombol Lewati muncul pada bagian yang sudah pernah dibaca.
- Layar akhir menampilkan keputusan yang membawamu ke sana.
- Setelah menemukan satu akhir cerita, kamu dapat memulai lagi dari bab mana pun.

Permainan tersimpan otomatis di browser.

## Isi folder

- `naskah.js`: semua teks cerita dan pilihan.
- `mesin.js`: pembaca naskah dan aturan cerita tanpa tampilan.
- `game.js` dan `index.html`: tampilan, tombol, dan simpanan.
- `suara.js`: musik dan efek suara yang dibuat langsung di browser.
- `alat/uji.js`: memeriksa kata tidak baku, gambar, dan semua cabang cerita. Jalankan `node alat/uji.js` setelah mengubah naskah.
- `alat/baca.js`: mencetak cerita menurut urutan pilihan, misalnya `node alat/baca.js 1322323132221`, supaya naskah mudah dibaca ulang.
- `alat/peluang.js`: menghitung peluang setiap akhir cerita. Jalankan setelah mengubah syarat atau angka.
- `alat/uji_layar.js`: mengukur semua teks dan memainkan cerita lewat tombol. Jalankan di konsol browser saat game terbuka.
- `alat/versi.js`: menandai versi supaya ponsel selalu memuat yang terbaru. Jalankan `node alat/versi.js` setiap kali sebelum mengunggah.
- `alat/server.js`: server lokal. Jalankan `node alat/server.js`, lalu buka http://localhost:5182.

## Menulis naskah

- `== nama | Bab 1 | Judul | Waktu` membuat label. Bagian setelah tanda garis hanya diperlukan untuk awal bab.
- `@latar`, `@depan`, `@tokoh`, `@benda`, `@musik`, dan `@suara` mengatur panggung. `@jeda 1.5` memberi hening selama 1,5 detik sebelum kalimat berikutnya.
- `Nama (raut): kalimat` adalah dialog. Baris tanpa nama adalah narasi. Baris yang diawali `~` adalah isi buku atau surat.
- `? pertanyaan` membuka pilihan. Setiap baris `* teks | petunjuk -> label` adalah satu pilihan.
- `@atur kas-5 tahu=1` mengubah angka. `{syarat}` di awal baris membuat baris itu tampil hanya jika syaratnya terpenuhi.

## Membuat gambar

Semua gambar berasal dari `alat/blender/pulang.py` dengan bahan, cahaya, dan kamera yang sama seperti Gerbang Bubu dan Kopi Bubu. Jalankan `sh alat/render.sh FOLDER_HASIL` untuk merender dan mengemas semuanya.

Huruf yang dipakai adalah Grandstander. Lisensinya ada di `gambar/OFL.txt`.
