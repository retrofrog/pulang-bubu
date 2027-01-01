/* Naskah lengkap Pulang, Bubu. Aturan bahasa ada di D:/Projects/CLAUDE.md. Cara menulisnya dijelaskan di README.md. */
// adegan: latar, waktu, benda depan, dan tokoh pada gambar akhir cerita. bahagia: 1 untuk akhir yang bahagia
const AKHIR = {
  kursi:   { nama: 'Kursi Kosong', petunjuk: 'Tetaplah bertugas pada malam terakhir.', sebab: 'Bubu memberikan obat itu kepada Kiki, lalu memilih menjaga warga di hilir pada malam terakhir Dudu.', adegan: { latar: 'makan', waktu: 'kelam', depan: 'meja-dingin', tokoh: { kiri: ['bubu-hitam', 'sedih'] } } },
  tujuh:   { nama: 'Pukul Tujuh', petunjuk: 'Pulanglah pada malam terakhir.', sebab: 'Bubu memberikan obat itu kepada Kiki, lalu memilih menemani Dudu dan meninggalkan tugasnya di bendungan.', adegan: { latar: 'cg-genggam', waktu: 'malam', depan: '', tokoh: {} } },
  dosis:   { nama: 'Satu Dosis', petunjuk: 'Selamatkan Dudu dengan mengorbankan orang lain.', sebab: 'Bubu mengambil dosis milik Kiki untuk Dudu. Dudu selamat, tetapi ia tidak sanggup menerima keputusan itu.', adegan: { latar: 'kampung', waktu: 'sore', depan: 'gerobak', tokoh: { tengah: ['dudu', 'sedih'] } } },
  kaca:    { nama: 'Di Balik Kaca', petunjuk: 'Tanda tangani kontrak itu, lalu akuilah.', sebab: 'Bubu menukar Hutan Hulu dengan obat. Ketika lereng yang gundul itu longsor, ia mengakui kesalahannya.', adegan: { latar: 'penjara', waktu: 'siang', depan: 'kaca', tokoh: { kiri: ['bubu-tahanan', 'senang'], kanan: ['dudu-tua', 'senang'] } } },
  salah:   { nama: 'Pengakuan Dudu', petunjuk: 'Tanda tangani kontrak itu, lalu sembunyikan.', sebab: 'Bubu menukar Hutan Hulu dengan obat, lalu membakar buktinya. Dudu dipenjara karena kesalahan yang tidak ia lakukan.', adegan: { latar: 'penjara', waktu: 'malam', depan: 'kaca', tokoh: { kiri: ['walikota', 'sedih'], kanan: ['dudu-tahanan', 'sedih'] } } },
  jalan:   { nama: 'Jalan Tertutup', petunjuk: 'Hilangkan kepercayaan warga, lalu patuhilah aturan obat ketika Dudu tidak akan mendapat giliran.', sebab: 'Keputusan Bubu membuat warga berhenti percaya kepadanya. Kemarahan mereka menutup jalan ambulans Dudu.', adegan: { latar: 'dinas', waktu: 'malam', depan: 'massa', tokoh: { tengah: ['walikota', 'sedih'] } } },
  kenalan: { nama: 'Perkenalkan, Aku Bubu', petunjuk: 'Sadari penyakit Dudu lebih awal, lalu tunggu gilirannya.', sebab: 'Penyakit Dudu diketahui lebih awal, tetapi gilirannya tiba setelah hari kesepuluh. Obat itu menyelamatkan nyawanya, bukan ingatannya.', adegan: { latar: 'makan', waktu: 'siang', depan: 'meja', tokoh: { kiri: ['bubu-rumah', 'senang'], kanan: ['dudu-rumah', 'diam'] } } },
  kursi12: { bahagia: 1, nama: 'Dua Belas Kursi', petunjuk: 'Patuhilah antrean obat ketika warga benar-benar percaya kepadamu.', sebab: 'Bubu berlaku adil kepada semua orang, termasuk keluarganya sendiri. Warga membalasnya dengan mengembalikan nomor mereka untuk Dudu.', adegan: { latar: 'cg-meja', waktu: 'siang', depan: '', tokoh: {} } },
  pesawat: { bahagia: 1, nama: 'Sebelum Fajar', petunjuk: 'Lawanlah Pak Senin secara terbuka, dan jangan pernah berutang budi kepadanya.', sebab: 'Bubu tidak pernah menerima uang Pak Senin, jadi warga percaya kepadanya. Para pekerja Pak Senin sendiri yang menerbangkan obat itu.', adegan: { latar: 'cg-peluk', waktu: 'siang', depan: '', tokoh: {} } },
  pulang:  { bahagia: 1, nama: 'Pulang', petunjuk: 'Tanda tangani kontrak itu, lalu perbaikilah sebelum terlambat.', sebab: 'Bubu mengakui kesalahannya sebelum sebatang pohon pun ditebang. Ia kehilangan jabatannya, tetapi dapat pulang.', adegan: { latar: 'cg-sungai', waktu: 'sore', depan: '', tokoh: {} } },
  terbuka: { bahagia: 1, nama: 'Jalan yang Terbuka', petunjuk: 'Mintalah maaf kepada warga, belilah obat untuk mereka, lalu mohonlah jalan.', sebab: 'Bubu pernah meminta maaf kepada warga dan membeli obat untuk semua orang. Ketika ia memohon jalan, warga membukanya.', adegan: { latar: 'kampung', waktu: 'sore', depan: 'gerobak', tokoh: { kiri: ['bubu-lama', 'senang'], kanan: ['dudu', 'senang'] } } },
  halaman: { bahagia: 1, nama: 'Halaman demi Halaman', petunjuk: 'Pulanglah pada malam hujan, sadari penyakit Dudu lebih awal, dan jangan biarkan bendungan jebol.', sebab: 'Bubu pulang pada malam hujan ketika listrik padam. Kenangan malam itulah yang membawa ingatan Dudu kembali.', adegan: { latar: 'makan', waktu: 'siang', depan: 'meja', tokoh: { kiri: ['bubu-rumah', 'senang'], kanan: ['dudu-rumah', 'senang'] } } },
};
/* Ringkasan keputusan di layar akhir: [syarat, kalimat] */
const JEJAK = [
  ['bendungan', 'Bendungan di hulu diperbaiki sebelum musim hujan.'], ['rs', 'Rumah Sakit Bening dibangun lebih dahulu.'], ['beras', 'Beras dibagikan kepada keluarga miskin lebih dahulu.'],
  ["sungai=='ungsi'", 'Tiga kampung diungsikan sebelum banjir datang.'], ["sungai=='periksa'", 'Insinyur dijadwalkan berangkat, tetapi air datang lebih cepat.'], ["sungai=='diam'", 'Peringatan Pak Tirta dirahasiakan.'],
  ["aturan=='antre'", 'Obat dibagikan sesuai urutan mendaftar.'], ["aturan=='akhir'", 'Keluarga Wali Kota mendapat giliran obat paling akhir.'], ["aturan=='pejabat'", 'Para pejabat mendapat obat lebih dahulu.'],
  ['cepat', 'Penyakit Dudu diketahui pada hari keempat.'], ['!cepat', 'Penyakit Dudu baru diketahui pada hari kesembilan.'],
  ['utang', 'Sumbangan Pak Senin diterima.'], ['!utang', 'Sumbangan Pak Senin ditolak.'], ['siar', 'Kontrak Pak Senin dibacakan di televisi.'], ['beli', 'Kas kota dipakai untuk membeli obat tambahan.'],
];
const ORANG = [
  ['walikota', 'Bubu', 'Wali Kota Bening. Dahulu ia berjualan sup di Kampung Bambu.'],
  ['dudu-rumah', 'Dudu', 'Suami Bubu. Ia memasak makan malam setiap hari dan mencatat sesuatu di buku cokelatnya.'],
  ['sekar', 'Sekar', 'Sekretaris Wali Kota dan ibu Kiki.'],
  ['kiki', 'Kiki', 'Anak Sekar yang berumur tujuh tahun. Ia sering makan malam bersama Dudu.'],
  ['kakek', 'Pak Tirta', 'Penjaga bendungan di hulu Sungai Bening selama tiga puluh lima tahun.'],
  ['keuangan', 'Pak Gembul', 'Kepala Keuangan Kota. Ia mengurus kas kota.'],
  ['dokter', 'Dokter Laras', 'Dokter yang menangani demam rawa.'],
  ['senin', 'Pak Senin', 'Pengusaha kayu terkaya. Ia menginginkan izin menebang Hutan Hulu.'],
];
const NASKAH = String.raw`
== prolog | Prolog | Gerobak Sup | Lima tahun yang lalu
@latar kampung sore
@musik hangat
@tokoh kiri=bubu-lama:senang kanan=dudu:senang
@depan gerobak
Lima tahun yang lalu, Bubu dan Dudu berjualan sup di Kampung Bambu, di tepi Sungai Bening.
Gerobak mereka kecil. Dudu memasak, dan Bubu mencuci mangkuk. Bubu pernah mencoba memasak satu kali, dan supnya terlalu asin.
Setiap pukul tujuh malam, mereka menutup gerobak itu, lalu makan malam berdua.
Dudu (senang): Sisa supnya tepat dua mangkuk. Hari ini kita beruntung lagi!
Bubu (diam): Kamu selalu menyisihkan dua mangkuk sebelum kita mulai berjualan. Itu bukan keberuntungan.
Dudu (senang): Jadi, selama ini kamu tahu?
Bubu (senang): Aku tahu sejak hari pertama kita menikah.
@latar banjir kelam hujan
@musik tegang
@suara guntur
Pada musim hujan tahun itu, bendungan tua milik kota di hulu sungai meluap. Air menghanyutkan jembatan dan separuh kampung.
Warga menunggu bantuan dari Balai Kota selama sembilan hari. Bantuan itu tidak pernah datang.
@tokoh kiri=bubu-lama:sedih kanan=dudu:diam
Bubu mencatat siapa saja yang hilang dan membagi tugas. Dudu memasak untuk semua orang dengan gerobak sup mereka.
@tokoh kiri=bubu-lama:diam kanan=kakek:sedih
Pak Tirta: Saya sudah tiga puluh tahun menjaga bendungan itu. Setiap tahun saya menulis surat ke Balai Kota, dan tidak satu pun dibalas.
Pak Tirta (diam): Andai saja wali kota kita seperti kamu, Bubu.
@latar kampung malam
@musik hangat
Kalimat itu diulangi oleh tetangga, lalu oleh kampung sebelah, lalu oleh seluruh kota.
Empat tahun kemudian, Bubu mencalonkan diri sebagai wali kota. Dudu menjual gerobak mereka untuk membayar poster.
@latar cg-sungai malam
Bubu menang. Malam itu, ketika semua orang sudah pulang, mereka duduk berdua di tepi sungai.
@latar kampung malam
@tokoh kiri=bubu-lama:sedih kanan=dudu:senang
Bubu (sedih): Aku takut, Dudu. Bagaimana jika aku tidak sanggup?
Dudu (diam): Kamu akan menjaga ratusan ribu orang. Aku tidak dapat membantumu dalam hal itu.
Dudu (senang): Namun, aku dapat memasak. Jadi, aku hanya meminta satu hal: pulanglah untuk makan malam.
? Apa jawaban Bubu?
* Aku berjanji. Pukul tujuh, setiap malam. | Janji yang indah, tetapi berat. -> prolog_janji
* Aku akan berusaha, tetapi aku tidak berani berjanji. | Jawaban yang jujur. -> prolog_jujur

== prolog_janji
@atur berjanji=1
Bubu (senang): Kalau aku lupa, tagih saja janjiku. Aku tidak akan marah.
Dudu (senang): Kalau kamu terlambat, supnya akan kuhangatkan.
@ke prolog_akhir
== prolog_jujur
Bubu (diam): Aku akan berusaha. Namun, aku tidak berani menjanjikan sesuatu yang mungkin kulanggar.
Dudu (senang): Itulah sebabnya aku memilihmu. Kalau kamu terlambat, supnya akan kuhangatkan.
@ke prolog_akhir

== prolog_akhir
@latar cg-sungai malam
Mereka duduk di sana sampai lampu terakhir di kampung itu padam.
@ke bab1

== bab1 | Bab 1 | Hari Pertama | Hari pelantikan Wali Kota
@latar balaikota pagi
@musik hangat
@depan massa
@tokoh kiri=walikota:senang kanan=dudu-jas:senang
Pagi itu, alun-alun penuh sesak. Bubu dilantik sebagai Wali Kota Bening.
Dudu (diam): Dasi ini mencekikku. Apakah suami wali kota boleh memakai celemek?
Bubu (senang): Besok boleh. Hari ini, bertahanlah.
@latar kerja siang
@depan kerja
@tokoh kiri=walikota:diam kanan=sekar:diam
Sekar: Selamat siang, Ibu Wali Kota. Nama saya Sekar. Saya sekretaris Ibu.
Sekar (senang): Anak saya, Kiki, menitipkan gambar ini untuk Ibu. Umurnya tujuh tahun.
@benda lukisan
Dalam gambar itu, Bubu memegang payung yang sangat besar. Semua rumah di kota ini berteduh di bawahnya.
Bubu (senang): Sampaikan terima kasih saya kepada Kiki. Gambar ini akan saya pajang di meja saya.
@benda -
@tokoh kiri=walikota:diam kanan=keuangan:diam
Pak Gembul, Kepala Keuangan Kota, datang membawa buku kas yang tipis.
Pak Gembul (sedih): Kas kota hanya cukup untuk satu program besar tahun ini, Bu. Yang lain harus menunggu.
Pak Gembul (diam): Bendungan di hulu sudah tua. Kota ini juga kekurangan rumah sakit, dan banyak keluarga kekurangan beras.
? Program mana yang didahulukan?
* Perbaiki bendungan di hulu. | Mahal. Warga mungkin mengeluh karena hasilnya baru terasa saat musim hujan. -> b1_bendungan
* Bangun Rumah Sakit Bening. | Mahal. Warga menyambutnya dengan baik. -> b1_rs
* Bagikan beras kepada keluarga miskin. | Lebih murah. Warga langsung merasakannya. -> b1_beras

== b1_bendungan
@atur kas-30 warga-5 bendungan=1
Bubu (diam): Saya pernah melihat bendungan itu meluap. Perbaiki sebelum musim hujan.
Pak Gembul (diam): Warga kota mungkin mengeluh, Bu. Mereka tidak melihat bendungan itu setiap hari.
@ke b1_senin
== b1_rs
@atur kas-30 warga+10 rs=1
Bubu (diam): Bangun rumah sakitnya. Orang sakit tidak dapat menunggu sampai tahun depan.
Pak Gembul (senang): Baik, Bu. Kas kita akan hampir kosong, tetapi baru kali ini saya senang menghabiskan uang.
@ke b1_senin
== b1_beras
@atur kas-20 warga+15 beras=1
Bubu (diam): Bagikan berasnya. Tidak ada orang yang dapat berpikir jernih saat lapar.
Pak Gembul (senang): Baik, Bu. Truk pertama berangkat sore ini.
@ke b1_senin

== b1_senin
@latar kerja sore
@depan kerja
@musik tegang
@tokoh kiri=walikota:diam kanan=senin:diam
Sore harinya, tamu terakhir datang tanpa janji temu. Pak Senin adalah pengusaha kayu terkaya di kota ini.
Pak Senin: Selamat atas kemenangan Ibu. Saya ingin menyumbang untuk kas kota. Jumlahnya besar.
Pak Senin: Anggap saja ini tanda persahabatan. Kelak, mungkin Ibu bersedia membicarakan izin menebang Hutan Hulu.
Hutan itu milik kota, dan Bubu mengenalnya. Akar pohonnya menahan air hujan dan tanah di lereng, tepat di atas Kampung Bambu.
? Bagaimana Bubu menanggapinya?
* Tolak sumbangan itu. | Kas tidak bertambah, tetapi Bubu tidak berutang budi. -> b1_tolak
* Terima sumbangannya, tetapi jangan janjikan izin apa pun. | Kas bertambah. Pak Senin akan mengingatnya. -> b1_terima

== b1_tolak
@atur warga+5
Bubu (diam): Terima kasih, Pak Senin. Namun, hutan itu tidak dijual, begitu pula persahabatan saya.
Pak Senin: Saya menghargai pendirian Ibu. Pintu saya tetap terbuka jika suatu hari Ibu membutuhkan sesuatu.
@ke b1_malam
== b1_terima
@atur kas+20 utang=1
Bubu (diam): Kota ini menerima sumbangan Bapak. Namun, saya tidak menjanjikan izin apa pun.
Pak Senin: Tentu saja, Bu. Saya hanya berharap Ibu tidak melupakan hari ini.
@ke b1_malam

== b1_malam
@latar kerja-malam malam
@depan kerja
@musik sunyi
@tokoh kiri=walikota:sedih kanan=sekar:diam
Jarum jam menunjukkan pukul enam lewat empat puluh. Rapat anggaran belum selesai.
Sekar: Para camat masih menunggu di ruang rapat, Bu. Anggaran ini harus diserahkan kepada dewan kota besok pagi.
Sekar: Pak Dudu juga menelepon. Beliau bertanya apakah supnya perlu dihangatkan.
Rumah dinas terletak di seberang sungai, dua puluh menit dari Balai Kota. Jika Bubu pulang sekarang, para camat juga akan pulang, dan anggaran tidak akan selesai malam ini.
? Ke mana Bubu pergi malam ini?
* Pulang untuk makan malam. | Anggaran terlambat diserahkan. Para camat akan kecewa. -> b1_pulang
* Selesaikan rapat bersama para camat. | Anggaran beres malam ini. Dudu menunggu. -> b1_rapat

== b1_pulang
@atur janji+1 m1=1 warga-5
@latar makan
@depan meja
@musik hangat
@tokoh kiri=bubu-rumah:senang kanan=dudu-rumah:senang
Meja makan di rumah dinas dibuat untuk dua belas orang. Dudu menaruh kedua mangkuk bersebelahan di ujung meja.
Dudu (senang): Juru masak rumah dinas melarangku masuk ke dapur. Jadi, aku memasak ketika beliau sedang tidur siang.
Bubu (senang): Baru hari pertama, suamiku sudah melanggar aturan rumah dinas.
Setelah makan, Dudu menulis sesuatu di sebuah buku cokelat.
@benda buku
Bubu (diam): Buku apa itu?
Dudu (diam): Buku resep.
Ia menutupnya terlalu cepat. Bubu tersenyum dan tidak bertanya lagi.
@ke bab2
== b1_rapat
@atur warga+5 m1=0
@latar makan-2230 kelam
@depan meja-dingin
@tokoh kanan=dudu-rumah:pejam
Rapat selesai pada pukul sepuluh lewat sepuluh. Ketika Bubu pulang, Dudu sudah tertidur di kursinya.
Mangkuk Bubu ditutup dengan piring. Di atasnya ada secarik kertas: "Supnya tinggal dihangatkan."
@benda buku
Di dekat tangan Dudu ada sebuah buku cokelat. Di sampulnya tertulis "Buku Resep".
Bubu menyelimuti Dudu, lalu makan sendirian pelan-pelan supaya suaminya tidak terbangun.
@ke bab2

== bab2 | Bab 2 | Retakan | Delapan bulan kemudian
@latar kerja pagi
@depan kerja
@musik hangat
@tokoh kiri=walikota:diam
Delapan bulan berlalu. Setiap pagi, Dudu menyiapkan bekal untuk Bubu. Di dalamnya selalu terselip secarik kertas.
@benda kertas
~ Mengapa wortel betah di rumah? Karena ia sudah berakar. Jangan lupa makan.
@benda -
Bubu (senang): Ini lelucon terburuk yang pernah kubaca.
Meskipun begitu, Bubu menyimpan semua kertas itu di laci mejanya.
@latar makan
@depan meja
@musik hangat
@tokoh kiri=kiki:senang kanan=dudu-rumah:senang
Pada malam biasa, Bubu sering pulang tepat waktu. Pada malam yang sulit, belum tentu.
Jika Sekar harus bekerja sampai malam, Kiki menunggunya di rumah dinas bersama Dudu.
Kiki (diam): Paman Dudu, mengapa kursinya ada dua belas?
Dudu (senang): Supaya kita dapat memilih tempat duduk yang paling dekat.
Kiki (senang): Nanti, kalau Ibu Wali Kota terlambat, aku boleh duduk di kursinya?
Dudu (senang): Boleh. Kursi yang ditempati selalu lebih baik daripada kursi yang kosong.
@latar kerja siang hujan
@depan kerja
@musik tegang
@tokoh kiri=walikota:diam kanan=kakek:sedih
Hujan turun selama sepuluh hari tanpa henti. Pak Tirta datang ke Balai Kota dengan sepatu penuh lumpur.
{bendungan} Pak Tirta (sedih): Tembok bendungan yang baru sangat kuat, Bu. Yang saya khawatirkan adalah tanggul tua di sisi timur. Di sana ada retakan.
{!bendungan} Pak Tirta (sedih): Ada retakan di tembok bendungan, Bu. Kemarin retakan itu sepanjang lengan saya. Pagi ini panjangnya sudah melebihi tinggi badan saya.
{bendungan} Pak Tirta (diam): Mungkin tanggul itu bertahan. Mungkin juga tidak. Saya tidak dapat memastikannya.
{!bendungan} Pak Tirta (diam): Mungkin tembok itu bertahan. Mungkin juga tidak. Saya tidak dapat memastikannya.
Pak Tirta (sedih): Jika jebol, tiga kampung di tepi sungai akan terendam, termasuk Kampung Bambu.
? Apa perintah Bubu?
* Ungsikan tiga kampung malam ini juga. | Mahal. Warga akan marah jika tidak terjadi apa-apa. -> b2_ungsi
* Kirim insinyur untuk memeriksanya besok pagi. | Lebih murah, tetapi memerlukan waktu. -> b2_periksa
* Minta Pak Tirta merahasiakannya supaya warga tidak panik. | Tidak memerlukan biaya. Jika air datang, warga tidak akan siap. -> b2_diam

== b2_ungsi
@atur kas-15 warga-5 sungai='ungsi'
Bubu (diam): Saya lebih suka dimarahi oleh orang yang selamat. Kosongkan ketiga kampung itu.
Pak Tirta (senang): Tiga puluh lima tahun saya menunggu kalimat itu, Bu.
@ke b2_malam
== b2_periksa
@atur kas-5 sungai='periksa'
Bubu (diam): Saya akan mengirim insinyur besok pagi. Kita harus tahu dahulu seberapa parah kerusakannya.
Pak Tirta (sedih): Baik, Bu. Semoga besok pagi belum terlambat.
@ke b2_malam
== b2_diam
@atur sungai='diam'
Bubu (sedih): Jangan beri tahu siapa pun dahulu, Pak. Orang yang panik dapat celaka tanpa banjir sekalipun.
Pak Tirta memandang Bubu lama sekali, lalu memakai kembali capingnya.
Pak Tirta (sedih): Kalau begitu, saya akan berjaga di sana, Bu. Jika airnya naik, saya akan memukul kentungan.
@ke b2_malam

== b2_malam
@latar kerja-malam malam hujan
@depan kerja
@musik sunyi
@tokoh kiri=walikota:diam kanan=sekar:sedih
Jam menunjukkan pukul enam lewat lima puluh. Listrik di beberapa wilayah mulai padam.
Sekar (sedih): Warga takut, Bu. Stasiun televisi kota meminta Ibu berbicara langsung malam ini, tepat pukul tujuh.
? Ke mana Bubu pergi malam ini?
* Pulang untuk makan malam. | Pak Gembul akan berpidato menggantikan Bubu. Warga mungkin kecewa. -> b2_pulang
* Berbicara langsung kepada warga. | Warga akan lebih tenang. Dudu menunggu. -> b2_pidato

== b2_pulang
@atur janji+1 m2=1 warga-5
@latar makan malam hujan
@depan meja
@musik hangat
@tokoh kiri=bubu-rumah:diam kanan=dudu-rumah:diam
Ketika sup mereka tinggal separuh, listrik di rumah dinas ikut padam. Dudu menyalakan sebatang lilin.
Dudu (diam): Kamu juga sedang menghitung, bukan?
Bubu (sedih): Menghitung apa?
Dudu (sedih): Atap rumah yang masih terlihat di atas air. Dahulu kita menghitungnya setiap pagi.
Bubu tidak menjawab. Dudu menggeser kursinya lebih dekat, dan mereka mendengarkan hujan bersama.
@ke b2_banjir
== b2_pidato
@atur warga+10 m2=0
Bubu (diam): Malam ini, pastikan tetangga Anda yang sudah tua tidak sendirian. Saya juga tidak akan tidur.
Di rumah dinas, Dudu menonton pidato itu sendirian. Ia menaruh mangkuk Bubu di depan televisi.
@ke b2_banjir

== b2_banjir
@latar banjir kelam hujan
@musik tegang
@suara guntur
{bendungan} Pada pukul dua pagi, air menjebol tanggul tua itu.
{!bendungan} Pada pukul dua pagi, air menjebol sebagian tembok bendungan.
Sungai Bening menelan Kampung Bambu untuk kedua kalinya.
@jika sungai=='ungsi' -> b2_h_ungsi
@jika sungai=='periksa' -> b2_h_periksa
@ke b2_h_diam
== b2_h_ungsi
@atur warga+20
@tokoh kiri=walikota:sedih kanan=kakek:diam
Rumah-rumah itu kosong ketika air datang. Tidak ada seorang pun yang meninggal.
Pak Tirta (sedih): Semua rumah hilang, Bu. Namun, semua orang masih ada.
@ke b2_pidato2
== b2_h_periksa
@atur warga-10
@tokoh kiri=walikota:sedih kanan=kakek:sedih
Para insinyur dijadwalkan berangkat pada pukul tujuh pagi. Air datang lima jam lebih cepat.
{bendungan} Tembok baru di bendungan menahan sebagian besar air. Meskipun begitu, tiga orang meninggal.
{!bendungan} Dua belas orang meninggal ketika masih tidur.
Pak Tirta (sedih): Saya seharusnya berbicara lebih keras kepada Ibu.
Bubu (sedih): Tidak, Pak. Sayalah yang seharusnya mendengarkan.
@ke b2_pidato2
== b2_h_diam
@atur warga-30 tirta=0
@tokoh kiri=walikota:sedih
Pak Tirta memukul kentungan sampai air mencapai pos jaganya. Ratusan orang terbangun dan sempat berlari.
{bendungan} Tembok baru di bendungan menahan sebagian besar air. Meskipun begitu, sembilan orang meninggal.
{!bendungan} Empat puluh satu orang tidak sempat.
Pagi harinya, tim penyelamat menemukan caping Pak Tirta di atas lumpur. Ia sendiri tidak pernah ditemukan.
@ke b2_pidato2

== b2_pidato2
@latar banjir siang
@musik sunyi
@depan massa
@tokoh tengah=walikota:sedih
Warga berkumpul di tepi air. Mereka menunggu Wali Kota berbicara.
{sungai=='diam'} Tidak seorang pun di sana tahu bahwa Pak Tirta sudah memperingatkan Wali Kota.
? Apa yang Bubu katakan?
* "Saya bertanggung jawab atas semua ini." | Jujur dan berisiko. -> b2_maaf
* "Hujan tahun ini di luar kendali siapa pun." | Tidak sepenuhnya bohong, tetapi warga pernah mendengar alasan seperti itu. -> b2_cuaca
* "Wali kota sebelumnya membiarkan semua ini rusak." | Warga akan marah kepada orang lain. -> b2_lama

== b2_maaf
@atur warga+10 pidato='maaf'
{bendungan} Bubu (sedih): Tanggul itu adalah tanggung jawab saya. Saya tidak meminta Anda memaafkan saya. Saya meminta izin untuk membangunnya kembali.
{!bendungan} Bubu (sedih): Bendungan ini adalah tanggung jawab saya. Saya tidak meminta Anda memaafkan saya. Saya meminta izin untuk memperbaikinya.
Tidak ada yang bertepuk tangan. Namun, seorang ibu maju dan memberikan selimut kepada Bubu yang basah kuyup.
@ke b2_dudu
== b2_cuaca
@atur warga-5 pidato='cuaca'
Bubu (sedih): Tidak ada yang sanggup menahan hujan sebesar ini. Kita semua adalah korban.
Seorang warga menjawab pelan: "Dahulu, orang di Balai Kota juga berkata begitu kepada kita."
@ke b2_dudu
== b2_lama
@atur warga+5 pidato='lama'
{bendungan} Bubu (diam): Para wali kota sebelum saya mengabaikan tanggul itu selama puluhan tahun. Kepada merekalah Anda seharusnya marah.
{!bendungan} Bubu (diam): Para wali kota sebelum saya mengabaikan bendungan ini selama puluhan tahun. Kepada merekalah Anda seharusnya marah.
Sorak setuju terdengar di mana-mana. Hanya Sekar yang menunduk dan tidak ikut bertepuk tangan.
@ke b2_dudu

== b2_dudu
@latar kerja sore
@depan kerja
@musik hangat
@tokoh kiri=walikota:sedih kanan=dudu-rumah:diam
Dudu datang ke kantor Bubu. Ia sudah memakai sepatu bot.
Dudu (diam): Dapur umum di Kampung Bambu kekurangan juru masak. Aku ingin pergi ke sana.
Dudu (senang): Aku akan pulang setiap sore. Kita tetap makan malam bersama.
? Apa jawaban Bubu?
* Pergilah. Mereka membutuhkanmu. | Dudu memasak di kampung yang terendam. -> b2_izin
* Tetaplah di sini. Aku tidak ingin terjadi sesuatu kepadamu. | Dudu tetap di rumah dinas. -> b2_larang

== b2_izin
@atur izin=1
Bubu (senang): Pergilah. Tidak ada yang memasak sup sebaik kamu.
Setiap pagi Dudu berangkat ke Kampung Bambu. Setiap sore ia pulang dengan celana basah sampai lutut.
Di bawah setiap mangkuk, ia menyelipkan kertas yang sama: "Jangan lupa makan."
Pada hari libur, Kiki ikut ke sana dan membantu membagikan mangkuk.
@ke bab3
== b2_larang
@atur izin=0
Bubu (sedih): Kumohon, tetaplah di sini. Aku tidak dapat bekerja jika harus mengkhawatirkanmu.
Dudu menurut. Namun, minggu itu pendopo rumah dinas dibuka untuk para pengungsi, dan Dudu memasak bagi mereka setiap hari.
Di bawah setiap mangkuk, ia menyelipkan kertas yang sama: "Jangan lupa makan."
Sepulang sekolah, Kiki membantunya mencuci dan membagikan mangkuk.
@ke bab3

== bab3 | Bab 3 | Air Surut | Tiga minggu setelah banjir
@latar kerja siang
@depan kerja
@musik tegang
@tokoh kiri=walikota:diam kanan=dokter:sedih
Air akhirnya surut dan meninggalkan lumpur. Tidak lama setelah itu, orang-orang mulai sakit.
Dokter Laras: Namanya demam rawa, Bu. Penyakit ini menular lewat air banjir dan barang yang terkena air itu. Gejala awalnya adalah batuk dan tangan yang terasa panas.
{rs} Dokter Laras (diam): Untunglah Rumah Sakit Bening sudah dibuka. Setidaknya semua pasien mendapat tempat tidur.
{!rs} Dokter Laras (sedih): Rumah sakit lama sudah penuh, Bu. Sebagian pasien berbaring di lantai Balai Kota.
{beras} Dokter Laras (diam): Namun, keluarga yang menerima beras lebih kuat melawan demam. Tanpa pembagian itu, pasien kita pasti jauh lebih banyak.
@benda serum
Dokter Laras (diam): Obatnya hanya tiga ratus dosis, dan kami sanggup menyiapkan tiga puluh dosis setiap hari.
Dokter Laras (sedih): Obat itu harus diberikan paling lambat pada hari kesepuluh. Setelah itu, nyawa pasien mungkin tertolong, tetapi tubuh atau ingatannya sudah telanjur rusak.
Bubu (sedih): Dapatkah kita membeli lebih banyak?
Dokter Laras (sedih): Obat itu hanya dibuat di Pulau Teh, Bu. Seorang pembeli memborong persediaan mereka sebelum wabah ini menjadi berita. Mereka baru dapat menjual lagi setelah membuat yang baru.
Bubu (sedih): Dapatkah kita meminta bantuan provinsi atau kota lain?
Dokter Laras (sedih): Sembilan kota lain juga kebanjiran, Bu. Provinsi dan pemerintah pusat meminta kita bertahan sampai bulan depan.
Bubu (sedih): Berapa orang yang sakit?
Dokter Laras (sedih): Hari ini seratus dua puluh. Jumlahnya akan melampaui tiga ratus.
@benda -
? Siapa yang mendapat obat lebih dahulu?
* Sesuai urutan mendaftar, tanpa pengecualian. | Adil dan mudah dipahami. -> b3_antre
* Sesuai urutan, dan keluarga saya paling akhir. | Warga akan sangat percaya kepada Bubu. Jika keluarganya sakit, obatnya mungkin sudah habis. -> b3_akhir
* Pejabat dan keluarganya lebih dahulu. | Balai Kota tetap bekerja. Warga akan marah. -> b3_pejabat

== b3_antre
@atur warga+10 aturan='antre'
Bubu (diam): Semua orang mendapat nomor sesuai urutan mendaftar. Tidak ada pengecualian, termasuk untuk saya.
@ke b3_sekar
== b3_akhir
@atur warga+20 aturan='akhir'
Bubu (diam): Semua orang mendapat nomor sesuai urutan mendaftar. Jika keluarga saya sakit, mereka mendapat giliran paling akhir.
Keesokan harinya, kalimat itu dicetak di halaman depan semua koran.
@ke b3_sekar
== b3_pejabat
@atur warga-25 aturan='pejabat'
Bubu (sedih): Dahulukan para pejabat dan keluarganya. Jika Balai Kota berhenti bekerja, tidak ada yang dapat mengurus obat ini.
Dokter Laras (sedih): Baik, Bu. Saya akan menyampaikannya kepada orang-orang yang sudah mengantre sejak subuh.
@ke b3_sekar

== b3_sekar
@latar kerja-malam malam
@depan kerja
@musik sunyi
@tokoh kiri=walikota:diam kanan=sekar:sedih
Dua hari berlalu. Sekar menaruh setumpuk berkas di meja. Matanya sembap.
Bubu (diam): Sekar, kamu baik-baik saja?
Sekar (diam): Saya hanya kurang tidur, Bu. Kiki hanya masuk angin, dan neneknya sedang menjaganya.
Sekar (sedih): Pembagian obat dimulai besok, jadi truknya harus berangkat ke semua kecamatan pukul tujuh malam ini. Para camat berebut jatah, dan hanya Ibu yang mereka dengarkan.
? Ke mana Bubu pergi malam ini?
* Pulang untuk makan malam. | Truk obat akan berangkat terlambat. -> b3_pulang
* Mengatur sendiri keberangkatan truk obat. | Obat tiba tepat waktu. Dudu menunggu. -> b3_truk

== b3_pulang
@atur janji+1 m3=1 warga-5
@latar makan
@depan meja
@tokoh kiri=bubu-rumah:diam kanan=dudu-rumah:diam
Pada pukul tujuh, Bubu sudah duduk di meja makan. Tanpa Bubu, truk obat baru berangkat pada pukul sembilan.
Malam itu, sendok Dudu jatuh dua kali.
Dudu (diam): Licin sekali. Sepertinya aku belum mencucinya sampai bersih.
Dudu memalingkan wajah, lalu batuk ke lengan bajunya. Bubu menggenggam tangannya. Tangan itu panas.
Bubu (sedih): Sudah berapa lama kamu batuk?
Dudu (diam): Baru empat hari. Aku hanya terlalu lama berdiri di dekat kompor.
? Apa yang Bubu lakukan?
* Ajak Dudu ke dokter malam ini juga. | Dudu akan membantah. -> b3_dokter
* Percaya kepada Dudu, lalu minta ia beristirahat. | Ia tampak sangat lelah. -> b3_percaya
== b3_dokter
@atur cepat=1
Bubu (diam): Ambil jaketmu. Kita pergi ke rumah sakit sekarang.
Dudu (sedih): Supnya belum habis.
Bubu (sedih): Dudu, kumohon.
@latar rs
@depan ranjang-rs
@tokoh kiri=dokter:sedih tengah=dudu-sakit:diam
Dokter Laras (sedih): Ini demam rawa, Pak Dudu. Mulai malam ini, Bapak terdaftar sebagai pasien.
@ke bab4
== b3_percaya
Bubu (sedih): Besok kamu harus beristirahat. Berjanjilah.
Dudu (senang): Aku berjanji. Sekarang, habiskan supmu.
Malam itu Bubu mendengar Dudu batuk di dapur. Ketika Bubu datang, Dudu berkata bahwa ia hanya tersedak.
@ke bab4
== b3_truk
@atur warga+10 m3=0
@latar makan-2315 kelam
@depan meja-dingin
@tokoh kanan=dudu-rumah:pejam
Truk terakhir berangkat pada pukul sebelas malam. Ketika Bubu pulang, Dudu tertidur dengan kepala di atas meja.
Bubu menyelimutinya, lalu mencium pipinya. Pipi itu hangat sekali.
"Pasti karena terlalu lama berdiri di dekat kompor," pikir Bubu. Ia menutup pintu pelan-pelan.
@ke bab4

== bab4 | Bab 4 | Nomor Urut | Lima hari kemudian
@latar rs
@musik sedih
@depan ranjang-rs
@jika cepat -> b4_cepat
@tokoh tengah=dudu-sakit:pejam kanan=dokter:sedih
Juru masak rumah dinas menemukan Dudu tergeletak di lantai dapur. Ambulans membawanya ke rumah sakit.
Dokter Laras (sedih): Ini demam rawa, Bu. Hari ini hari kesembilan sejak gejala pertamanya. Pak Dudu sudah mengetahuinya sejak lama.
@tokoh kiri=walikota:sedih tengah=dudu-sakit:diam
Bubu (sedih): Mengapa kamu tidak memberitahuku?
{m3} Bubu (sedih): Malam itu tanganmu panas. Seharusnya aku tidak percaya begitu saja.
{m3} Dudu (sedih): Aku ingin makan malam kita tetap menjadi makan malam. Bukan pemeriksaan dokter.
{!m3} Dudu (sedih): Aku ingin memberitahumu saat makan malam.
{!m3} Bubu tidak dapat menjawab. Pada malam keberangkatan truk obat, ia pulang terlalu larut.
{aturan=='akhir'} Dudu (diam): Selain itu, aku tahu aturanmu. Keluarga kita mendapat giliran paling akhir, dan obatnya tidak akan cukup. Aku tidak ingin kamu menyesali aturan itu.
{aturan!='akhir'} Dudu (diam): Selain itu, aku tahu jumlah obatnya. Setiap hari aku memasak untuk orang-orang yang mengantre. Jika aku ikut mendaftar, salah satu dari mereka tidak akan mendapat obat.
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
{aturan=='akhir'} Dokter Laras (sedih): Sesuai aturan Ibu, keluarga Wali Kota mendapat giliran paling akhir. Obat itu akan habis sebelum giliran Pak Dudu tiba.
{aturan=='antre'} Dokter Laras (sedih): Beliau baru terdaftar hari ini, pada nomor 347. Obat kita hanya sampai nomor 300.
{aturan=='pejabat'} Dokter Laras (sedih): Sesuai aturan Ibu, Pak Dudu berhak didahulukan. Namun, beliau menolak dan mendaftar sebagai warga biasa. Nomornya 347. Obat kita hanya sampai nomor 300.
Dokter Laras (sedih): Tanpa obat, Pak Dudu mungkin hanya bertahan dua atau tiga hari.
@ke b4_dosis
== b4_cepat
@tokoh kiri=walikota:sedih tengah=dudu-sakit:diam
Dudu masih terbaring di rumah sakit. Demamnya belum turun. Hari ini hari kesembilan sejak ia sakit.
@jika aturan=='akhir' -> b4_cepat_akhir
Dudu (senang): Nomorku 214. Lumayan. Dahulu, antrean gerobak sup kita lebih panjang.
{aturan=='pejabat'} Menurut aturan Bubu, Dudu berhak didahulukan. Dudu menolak hak itu dan mendaftar sebagai warga biasa.
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Dokter Laras (sedih): Giliran nomor 214 baru tiba tiga hari lagi, Bu. Itu hari kedua belas bagi Pak Dudu.
Dokter Laras (sedih): Jika beliau bertahan sampai saat itu, obatnya masih dapat menyelamatkan nyawanya. Namun, saya tidak tahu apa yang sudah dirusak oleh demam itu.
@ke b4_dosis
== b4_cepat_akhir
Dudu (senang): Seluruh kota memuji aturanmu, Bubu. Aku bangga menjadi orang terakhir dalam antrean.
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Dokter Laras (sedih): Penyakit beliau diketahui lebih awal, tetapi aturan Ibu menempatkannya di urutan terakhir. Obat itu akan habis sebelum gilirannya tiba.
Dokter Laras (sedih): Tanpa obat, Pak Dudu mungkin hanya bertahan dua atau tiga hari.
@ke b4_dosis

== b4_dosis
@benda serum
Dokter Laras (diam): Malam ini tersisa satu dosis. Dosis itu milik seorang anak di kamar sebelah. Tubuhnya sudah sangat lemah. Tanpa obat malam ini, ia tidak akan tertolong.
Bubu (sedih): Bagaimana dengan dosis besok?
Dokter Laras (sedih): Semuanya sudah ada pemiliknya, Bu. Mereka juga mendekati hari kesepuluh.
Bubu (sedih): Bagaimana dengan Pulau Teh?
Dokter Laras (sedih): Mereka sudah dapat menjual obat lagi, tetapi harganya mahal dan kapalnya memerlukan waktu enam hari. Satu-satunya pesawat ke sana milik Pak Senin, dan ia menolak menerbangkannya untuk kita.
? Apa yang Bubu tanyakan?
* Siapa nama anak itu? | Mengetahuinya tidak akan mempermudah apa pun. -> b4_nama
* Jangan sebutkan namanya. | Bubu takut mendengar jawabannya. -> b4_tanpa

== b4_nama
@atur tahu=1
Bubu (sedih): Saya harus mengetahuinya, Dokter. Siapa namanya?
Dokter Laras (sedih): Kiki, Bu. Anak sekretaris Ibu.
{aturan=='pejabat'} Dokter Laras (sedih): Sekar berhak didahulukan, tetapi ia menolak. Katanya, ia tidak tega melewati orang-orang yang mengantre sejak subuh.
@benda lukisan
Di meja kerja Bubu masih ada gambar payung besar itu. Sekar tidak pernah berkata bahwa Kiki sakit separah ini.
@ke b4_senin
== b4_tanpa
Bubu (sedih): Jangan, Dokter. Kalau saya tahu, saya tidak akan sanggup memilih.
Dokter Laras (sedih): Baik, Bu. Saya hanya dapat berkata bahwa umurnya tujuh tahun.
@ke b4_senin

== b4_senin
@latar kerja-malam malam hujan
@depan kerja
@musik tegang
@tokoh kiri=walikota:sedih kanan=senin:diam
Malam itu, Pak Senin datang lagi. Kali ini ia membawa sebuah map.
Pak Senin: Gudang saya di Pulau Teh menyimpan seribu dosis. Pesawat saya dapat tiba besok pagi. Semua orang selamat, termasuk suami Ibu.
Bubu (sedih): Jadi, Bapak yang memborong obat itu. Bapak membiarkan orang-orang sakit dan menunggu harganya naik.
Pak Senin: Saya pengusaha, Bu. Ibu boleh melaporkan saya. Namun, gudang itu berada di luar wilayah Ibu. Penyitaannya akan memakan waktu berminggu-minggu.
@benda surat
Pak Senin: Sebagai gantinya, saya hanya memerlukan izin untuk menebang Hutan Hulu. Tidak perlu ada yang mengetahuinya.
{utang} Pak Senin: Ibu masih ingat sumbangan saya pada hari pertama? Sayang sekali jika koran salah memahaminya.
Bubu (sedih): Hutan itu menahan lereng di atas Kampung Bambu.
Pak Senin: Lereng itu mungkin longsor suatu hari nanti. Suami Ibu sakit hari ini.
@benda -
@latar rs
@depan ranjang-rs
@musik sedih
@tokoh kiri=walikota:sedih tengah=dudu-sakit:diam
Sebelum mengambil keputusan, Bubu duduk di tepi tempat tidur.
Dudu (diam): Wajahmu seperti malam ketika kita menjual gerobak itu.
Bubu (sedih): Aku wali kota, Dudu. Aku dapat menyelamatkanmu malam ini juga.
Dudu (sedih): Aku tahu. Karena itulah aku takut.
Dudu (diam): Jangan memakai kursimu untuk menolongku. Aku tidak akan sanggup duduk di sebelahnya.
? Apa keputusan Bubu?
* {antri&&kas<30} Berikan dosis itu kepada pemiliknya, lalu tunggu giliran Dudu. | Gilirannya tiba tiga hari lagi, setelah hari kesepuluh. Kas kota tidak cukup untuk membeli obat. -> b4_patuh
* {!antri&&kas<30} Berikan dosis itu kepada pemiliknya. | Dudu tidak akan mendapat obat. Kas kota juga tidak cukup untuk membelinya. -> b4_patuh
* {antri&&kas>=30} Berikan dosis itu kepada pemiliknya, lalu beli obat tambahan. | Giliran Dudu tiba tiga hari lagi, setelah hari kesepuluh. Kapal obat tiba enam hari lagi. -> b4_beli
* {!antri&&kas>=30} Berikan dosis itu kepada pemiliknya, lalu beli obat tambahan. | Obat tiba enam hari lagi. Terlambat bagi Dudu, tetapi tidak bagi pasien lain. -> b4_beli
* {!utang} Bacakan kontrak itu di televisi malam ini juga. | Dosis malam ini tetap untuk anak itu. Nasib Dudu bergantung pada kepercayaan warga kepada Bubu. -> b4_siar
* {utang} Bacakan kontrak itu di televisi malam ini juga. | Dosis malam ini tetap untuk anak itu. Pak Senin pasti membalas dengan mengungkit sumbangannya. -> b4_siar
* Berikan dosis malam ini kepada Dudu. | Dudu selamat. Anak itu tidak. -> b4_ambil
* Tanda tangani kontrak Pak Senin. | Semua pasien selamat. Hutan Hulu akan ditebang. -> b4_kontrak

== b4_patuh
@atur warga+5
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Bubu (sedih): Berikan obat itu kepada pemiliknya.
Dokter Laras menunduk dalam-dalam, lalu pergi tanpa berkata apa-apa.
@ke b4_sekar
== b4_beli
@atur kas-30 warga+15 beli=1
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Bubu (sedih): Berikan obat itu kepada pemiliknya. Hubungi pabriknya di Pulau Teh, dan beli sebanyak yang mampu kita bayar.
Dokter Laras (sedih): Kapalnya baru tiba enam hari lagi, Bu.
Bubu (sedih): Saya tahu. Masih banyak orang yang dapat menunggu enam hari.
@ke b4_sekar
== b4_siar
@atur siar=1
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Bubu (sedih): Berikan dosis malam ini kepada pemiliknya, Dokter. Setelah itu, nyalakan televisi.
@latar balaikota malam hujan
@depan massa
@musik tegang
@tokoh tengah=walikota:sedih
Malam itu juga, Bubu berdiri di depan Balai Kota dan membacakan kontrak itu di hadapan kamera.
Bubu (sedih): Ada seribu dosis obat di gudang Pak Senin. Ia hanya mau menyerahkannya jika saya menjual Hutan Hulu. Saya tidak akan menjualnya.
Bubu (tangis): Kepada siapa pun yang memegang kunci gudang itu: mungkin anak Anda juga sedang mengantre.
@jika !utang&&warga>=50 -> bab5_pesawat
{utang} Satu jam kemudian, Pak Senin menjawab di saluran yang sama. Ia menunjukkan bukti sumbangan yang pernah diterima Bubu.
{utang} Sejak itu, banyak orang meragukan ucapan Bubu. Mereka mengira keduanya hanya bertengkar soal uang.
{!utang} Namun, warga sudah terlalu sering kecewa. Banyak yang mengira Bubu hanya sedang mencari orang lain untuk disalahkan.
@atur warga-15
Bubu menunggu di landasan sampai subuh. Tidak ada pesawat yang datang.
{kas>=30} @atur kas-30 beli=1
{beli} Sebelum kembali ke kantor, ia memesan obat tambahan dari Pulau Teh. Kapalnya baru tiba enam hari lagi.
@ke b4_sekar
== b4_sekar
@latar kerja pagi
@depan kerja
@musik sedih
@tokoh kiri=walikota:sedih kanan=sekar:sedih
{!siar} Keesokan paginya, Bubu menolak tawaran Pak Senin. Hutan Hulu tidak akan ditebang.
{siar} Pagi itu, Bubu duduk di kantornya tanpa sempat tidur. Hutan Hulu tetap tidak dijual.
Tidak lama kemudian, Sekar masuk tanpa mengetuk pintu.
Sekar (tangis): Semalam Kiki mendapat obat, Bu. Pagi ini demamnya turun.
{aturan=='pejabat'&&!tahu} Sekar (sedih): Saya berhak didahulukan, tetapi saya tidak tega melewati antrean. Hampir saja Kiki tidak tertolong.
Sekar (sedih): Lalu Dokter Laras memberi tahu saya tentang Pak Dudu. Ibu tahu dosis itu ada, tetapi Ibu tidak mengambilnya.
{tahu} Bubu (sedih): Kiki pernah memberi saya payung. Saya hanya mengembalikannya.
{!tahu} Bubu baru mengetahui siapa anak itu. Ia harus berpegangan pada meja.
@jika utang&&!siar -> b4_koran
@ke b4_arah
== b4_koran
@atur warga-15
@benda surat
Pagi itu juga, semua koran memuat berita yang sama: Wali Kota pernah menerima uang dari pengusaha kayu. Pak Senin menepati ancamannya.
@benda -
Bubu (sedih): Uang itu memang masuk ke kas kota. Namun, siapa yang akan percaya kepada saya sekarang?
@ke b4_arah
== b4_arah
@jika aturan!='pejabat'&&warga>=75 -> bab5_kembali
@jika antri -> bab5_kenalan
@jika warga<50 -> bab5_jalan
@ke bab5_patuh
== b4_ambil
@atur warga-10
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Bubu (sedih): Berikan dosis itu kepada Dudu.
Dokter Laras (sedih): Bu, anak itu sedang menunggu di kamar sebelah.
Bubu (sedih): Ini perintah.
Dokter Laras menyuntikkan obat itu tanpa memandang Bubu. Menjelang subuh, demam Dudu turun.
@ke bab5_dosis
== b4_kontrak
@atur warga+15
@latar kerja-malam malam hujan
@depan kerja
@tokoh kiri=walikota:sedih kanan=senin:diam
@benda surat
Bubu menandatangani kontrak itu. Tangannya tidak gemetar, dan justru itulah yang membuatnya takut.
Pak Senin: Jika izin ini dicabut, seluruh kota akan tahu bagaimana Ibu memperoleh obat itu.
Pak Senin: Ibu baru saja menyelamatkan semua pasien di kota ini. Tidurlah yang nyenyak.
@ke bab5_fajar

== bab5_patuh | Bab 5 | Malam Terakhir | Dua hari kemudian
@latar kamar-terang sore hujan
@depan ranjang
@musik sedih
@tokoh kiri=walikota:sedih tengah=dudu-sakit:diam kanan=dokter:sedih
Tanpa obat, keadaan Dudu memburuk. Ia meminta dirawat di rumah karena tidak ingin menghabiskan hari-hari terakhirnya di rumah sakit.
Sore ini hujan turun lagi dengan deras.
Dokter Laras (sedih): Mungkin malam ini, Bu. Jangan biarkan beliau sendirian.
@tokoh kiri=walikota:sedih tengah=dudu-sakit:diam
Dudu (senang): Aku meminta juru masak menyiapkan dua mangkuk. Resepku, tetapi beliau yang memasaknya. Semoga rasanya tidak terlalu buruk.
Dudu (diam): Pukul tujuh. Kamu akan datang, bukan?
@suara guntur
@latar kerja sore hujan
@depan kerja
@musik tegang
{tirta} @tokoh kiri=walikota:sedih kanan=kakek:sedih
{!tirta} @tokoh kiri=walikota:sedih kanan=keuangan:sedih
Sore itu juga, Bubu dipanggil ke kantornya karena ada keadaan darurat.
{tirta} Pak Tirta (sedih): Air bendungan naik lagi, Bu. Pintu air harus dibuka sebelum pukul tujuh. Jika tidak, tembok itu dapat jebol.
{!tirta} Pak Gembul (sedih): Air bendungan naik lagi, Bu. Saya hanya paham angka, dan angka di papan ukur itu buruk. Jika pintu air belum dibuka pada pukul tujuh, tembok itu dapat jebol.
Jika pintu air dibuka, sawah para petugasnya sendiri akan terendam. Dahulu Balai Kota menjanjikan ganti rugi, tetapi tidak pernah membayarnya. Kini mereka hanya mau membukanya jika Wali Kota datang sendiri.
Enam ribu orang tinggal di hilir. Mengungsikan mereka memerlukan waktu semalaman.
{!bendungan} Tembok itu baru ditambal setelah banjir, dan tambalannya belum pernah diuji.
{bendungan} Tanggul timur sudah diperbaiki, dan tembok bendungan memang baru. Namun, tembok itu belum pernah menahan air setinggi ini. Tidak seorang pun tahu apakah kekuatannya cukup.
Perjalanan ke bendungan memakan waktu dua jam. Sekarang pukul setengah lima.
? Ke mana Bubu pergi malam ini?
* Pergi ke bendungan. | Warga di hilir membutuhkan Wali Kota. -> a_kursi
* Pulang kepada Dudu. | Pukul tujuh. Dudu sedang menunggu. -> a_tujuh

== a_kursi
@latar bendungan malam hujan
@musik tegang
{tirta} @tokoh kiri=walikota:sedih kanan=kakek:diam
{!tirta} @tokoh kiri=walikota:sedih kanan=keuangan:diam
Bubu tiba pada pukul setengah tujuh. Ia menulis janji ganti rugi dengan tangannya sendiri, lalu menyerahkannya kepada para petugas satu per satu.
Pada pukul tujuh kurang tiga menit, ia memberi perintah. Pintu air terbuka dengan suara seperti guntur.
@suara telepon
@musik sunyi
@tokoh tengah=walikota:sedih
Pukul tujuh lewat dua puluh, telepon berdering.
Dokter Laras: Beliau meminta mejanya ditata untuk dua orang, Bu. Kemudian, beliau tertidur di kursinya.
@jeda 1.5
Dokter Laras: Supnya masih hangat ketika beliau pergi.
Di saku jaketnya, Bubu menemukan secarik kertas. Tulisannya miring dan gemetar.
@benda kertas
~ Jangan lupa makan.
@benda -
@tokoh tengah=walikota:tangis
Dudu menyelipkannya sore itu, ketika Bubu berpamitan.
@latar makan-2130 kelam
@depan meja-dingin
@musik sedih
@tokoh kiri=walikota:pejam
Bubu tiba di rumah pada pukul setengah sepuluh. Ia duduk di depan dua mangkuk itu sampai pagi.
{bendungan} Keesokan harinya, para insinyur melaporkan hasil pemeriksaan mereka. Tembok bendungan yang baru ternyata cukup kuat. Tembok itu tidak akan jebol meskipun pintu air tetap tertutup.
{bendungan} Malam itu, Bubu sebenarnya dapat pulang.
{!bendungan} Keesokan harinya, para insinyur melaporkan hasil pemeriksaan mereka. Tanpa perintah Bubu, tembok itu akan jebol dalam satu jam, dan enam ribu orang di hilir akan kehilangan rumah mereka.
{!bendungan} Semua orang itu selamat. Sebagian besar tidak pernah tahu apa yang dibayar Bubu untuk malam itu.
@ke buku
== buku
@latar makan kelam
@depan meja-dingin
@tokoh kiri=bubu-hitam:sedih
{beli} Pada minggu pemakaman itu, kapal obat dari Pulau Teh tiba. Semua pasien yang masih menunggu tertolong.
{!beli&&rs} Pada minggu pemakaman itu, obat habis. Rumah Sakit Bening merawat pasien siang dan malam, tetapi sebelas orang meninggal.
{!beli&&beras} Pada minggu pemakaman itu, obat habis. Banyak pasien bertahan karena cukup makan, tetapi tujuh belas orang meninggal.
{!beli&&!rs&&!beras} Pada minggu pemakaman itu, obat habis. Dua puluh enam pasien meninggal.
{sungai=='diam'&&jalur!='jalan'} Setelah pemakaman, Bubu mengakui di depan umum bahwa ia pernah merahasiakan peringatan Pak Tirta.
{sungai=='diam'&&jalur==''} Banyak yang memintanya mundur. Bubu berjanji menyelesaikan masa jabatannya.
{sungai=='diam'&&jalur=='tujuh'&&bendungan} Banyak yang memintanya mundur. Bubu berjanji menyelesaikan masa jabatannya.
@benda buku
Seminggu setelah pemakaman, Bubu membuka buku cokelat milik Dudu. Ternyata itu bukan buku resep.
{m1} ~ Hari pertama di rumah dinas. Bubu pulang tepat pukul tujuh. Kami duduk bersebelahan di meja untuk dua belas orang. Ia meminta tambah.
{!m1} ~ Hari pertama di rumah dinas. Bubu belum pulang, dan supnya kututup dengan piring. Tidak apa-apa. Ini baru hari pertama.
{m2} ~ Malam hujan. Bubu pulang, lalu listrik padam. Aku takut kepada hujan sejak banjir itu. Aku tidak pernah memberitahunya. Malam ini aku tidak takut.
{!m2} ~ Malam hujan. Bubu berbicara di televisi. Aku menaruh mangkuknya di depan layar supaya kami tetap makan bersama. Ia tampak kurus.
{m3&&cepat} ~ Aku sakit. Bubu menggenggam tanganku sepanjang jalan ke rumah sakit. Aku ingin jalannya lebih panjang.
{m3&&!cepat} ~ Bubu pulang malam ini. Sepertinya ia tahu bahwa aku sakit. Aku pandai memasak, tetapi tidak pandai berbohong.
{!m3} ~ Aku ingin memberi tahu Bubu bahwa aku sakit, tetapi aku tertidur sebelum ia pulang. Saat bangun, aku sudah berselimut. Jadi, ia pulang. Itu sudah cukup.
{berjanji&&m1+m2+m3==3} ~ Ia berjanji akan pulang setiap malam. Tidak ada orang yang sanggup menepati janji sebesar itu. Bubu hampir berhasil.
{berjanji&&m1+m2+m3<3} ~ Ia pernah berjanji akan pulang setiap malam. Aku tahu janji itu terlalu berat. Seharusnya aku memberitahunya bahwa aku tidak pernah marah.
{!berjanji} ~ Ia tidak pernah berjanji akan pulang setiap malam. Karena itu, setiap kali pintu terbuka, rasanya seperti hadiah.
Di halaman terakhir, akhirnya ada sebuah resep.
~ Sup untuk satu orang. Aku sudah mencoba menulisnya berkali-kali, tetapi takarannya selalu salah. Aku hanya tahu cara memasak untuk dua orang.
~ Jadi, masaklah untuk dua orang, Bubu. Kemudian, ajaklah seseorang makan.
@benda -
@tokoh kiri=bubu-hitam:tangis
Untuk pertama kalinya sejak pemakaman itu, Bubu menangis.
@jika jalur=='jalan' -> a_jalan_epilog
@jika jalur=='tujuh' -> a_tujuh_epilog
@ke a_kursi_epilog
== a_kursi_epilog
@musik hangat
@latar makan
@depan meja
@tokoh kiri=bubu-rumah:diam kanan=kiki:senang
Bubu menetapkan Hutan Hulu sebagai hutan lindung. Pak Senin diadili karena menimbun obat saat wabah.
Setahun kemudian, lampu kantor Wali Kota selalu padam sebelum pukul tujuh. Jika ada yang bertanya, Sekar menjawab bahwa Wali Kota sedang makan malam.
Kiki (senang): Rasanya hampir seperti sup Paman Dudu!
Bubu (senang): Hampir. Ibu masih terlalu banyak memberi garam.
Kiki (diam): Aku boleh duduk di kursi ini? Ini kursi Paman Dudu, bukan?
Bubu memandang kursi itu lama sekali.
Kiki (senang): Kata Paman Dudu, kursi yang ditempati selalu lebih baik daripada kursi yang kosong.
Bubu (sedih): Kalau begitu, duduklah. Sebelum supnya dingin.
@tamat kursi

== a_tujuh
@atur janji+1 jalur='tujuh'
@latar kamar hujan
@depan ranjang
@musik hangat
@tokoh kiri=bubu-rumah:sedih tengah=dudu-sakit:senang
Bubu meminta juru masak beristirahat, lalu memasak sendiri. Tepat pukul tujuh, ia membawa dua mangkuk ke tempat tidur.
@benda mangkuk
Dudu (diam): Ini terlalu asin.
Bubu (sedih): Aku tahu.
Dudu (senang): Bolehkah aku meminta tambah?
@benda -
Telepon di luar kamar berdering berkali-kali. Bubu tidak mengangkatnya.
Mereka tidak membicarakan kota. Mereka membicarakan gerobak, jembatan, dan pelanggan yang selalu meminta tambahan wortel.
{berjanji} Dudu (diam): Bubu, kamu menepati janjimu.
{!berjanji} Dudu (diam): Bubu, kamu pulang tepat pukul tujuh.
{berjanji&&janji>=4} Bubu (sedih): Aku hanya perlu pulang, Dudu. Kamulah yang selalu menunggu.
{!berjanji&&janji>=4} Bubu (sedih): Aku sudah berkata bahwa aku akan berusaha.
{berjanji&&janji<4} Bubu (sedih): Tidak. Aku terlalu sering terlambat.
{!berjanji&&janji<4} Bubu (sedih): Malam ini, ya. Pada malam-malam lain, aku terlalu sering terlambat.
{janji<4} Dudu (senang): Kamu datang malam ini. Bagiku, itu sudah cukup.
@musik sunyi
@tokoh kiri=bubu-rumah:pejam tengah=dudu-sakit:pejam
@latar cg-genggam kelam
@jeda 1.5
Hujan berhenti menjelang subuh. Tangan Dudu masih berada di dalam genggaman Bubu, tetapi tidak lagi panas.
@jika bendungan -> a_tujuh_kuat
@atur warga-30
@latar banjir pagi
@musik sedih
@tokoh tengah=walikota:sedih
Tanpa perintah Wali Kota, pintu air tidak pernah dibuka. Pada pukul delapan malam itu, tembok bendungan jebol.
Kentungan dibunyikan, dan hampir semua warga sempat berlari. Enam ribu orang kehilangan rumah. Dua puluh satu orang meninggal.
Pada pagi yang sama, Bubu menjadi janda sekaligus orang yang paling dibenci di kota ini.
Bubu (sedih): Semalam saya berada di rumah bersama suami saya. Saya tidak menyesal telah pulang. Saya menyesal karena Andalah yang menanggung akibatnya.
Bubu mengundurkan diri hari itu juga.
@ke buku
== a_tujuh_kuat
@latar bendungan pagi
@musik sedih
@tokoh tengah=walikota:sedih
Tanpa perintah Wali Kota, pintu air tidak pernah dibuka. Air naik sampai ke bibir tembok, lalu berhenti.
Bendungan yang dahulu diperbaiki Bubu menahan semuanya. Tidak ada korban pada malam itu.
@latar dinas pagi
@depan massa
@tokoh tengah=walikota:sedih
Hanya ada satu orang yang pergi. Sepanjang hari itu, orang-orang yang pernah makan supnya berdiri di depan rumah dinas tanpa berkata apa-apa.
@ke buku
== a_tujuh_epilog
@latar kampung sore
@musik hangat
@depan gerobak
@tokoh tengah=bubu-lama:diam
{bendungan} Setelah masa jabatannya berakhir, Bubu menolak mencalonkan diri lagi. Ia membeli kembali gerobak lama mereka, lalu pulang ke Kampung Bambu.
{!bendungan} Bubu mencari gerobak lama mereka dan membelinya kembali. Ia pulang ke Kampung Bambu dan ikut membangun rumah-rumah yang hilang.
Hutan Hulu masih berdiri di atas kampung itu. Pada hari terakhirnya di Balai Kota, Bubu menetapkannya sebagai hutan lindung. Pak Senin diadili karena menimbun obat saat wabah.
Setiap hari Minggu, Sekar dan Kiki datang dari pusat kota dan membantu mencuci mangkuk.
{bendungan} Supnya sering terlalu asin. Meskipun begitu, pelanggannya selalu datang lagi.
{!bendungan} Pada bulan pertama, tidak seorang pun mau membeli supnya. Bubu tetap membuka gerobaknya setiap hari.
{!bendungan} Supnya sering terlalu asin. Perlahan-lahan, satu per satu pelanggan datang kembali.
Di bawah setiap mangkuk, Bubu menyelipkan secarik kertas: "Jangan lupa makan."
Setiap pukul tujuh malam, Bubu menutup gerobaknya. Sisa supnya selalu tepat dua mangkuk.
Bubu (pejam): Hari ini kita beruntung lagi, Dudu.
@tamat tujuh

== bab5_jalan | Bab 5 | Jalan Tertutup | Dua hari kemudian
@atur jalur='jalan'
@latar dinas sore hujan
@depan massa
@musik tegang
@suara guntur
Tanpa obat, keadaan Dudu memburuk. Ia meminta dirawat di rumah karena tidak ingin menghabiskan hari-hari terakhirnya di rumah sakit.
Sore itu, ribuan orang mengepung rumah dinas.
{sungai!='ungsi'} Mereka membawa foto keluarga yang meninggal dalam banjir.
{sungai=='diam'} Buku jaga Pak Tirta ditemukan di dalam lumpur. Halaman terakhirnya dibacakan berulang kali: "Wali Kota sudah saya beri tahu."
{pidato=='lama'} Sebuah papan bertuliskan: "Siapa yang akan disalahkan kali ini?"
{utang} Di sebuah papan tertulis nama Pak Senin dan jumlah sumbangannya.
{aturan=='pejabat'} Mereka membawa nomor antrean yang didahului oleh para pejabat.
{aturan!='pejabat'&&beli} Sebagian membawa nomor antrean yang belum dipanggil. Bubu sudah memesan obat tambahan, tetapi mereka tidak lagi percaya bahwa kapalnya akan datang.
{aturan!='pejabat'&&!beli} Sebagian membawa nomor antrean yang tidak akan pernah dipanggil karena obatnya hampir habis.
Mereka berteriak bahwa Wali Kota tidak lagi mendengarkan warga. Semua jalan keluar tertutup.
Di hulu, air bendungan naik lagi. Para petugas membuka pintu air dan merelakan sawah mereka sendiri. Mereka sudah tidak percaya bahwa Wali Kota akan datang.
@latar kamar malam hujan
@depan ranjang
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:sedih
Ketika hari mulai gelap, Dokter Laras memanggil Bubu ke kamar.
Dokter Laras (sedih): Napas Pak Dudu melemah! Beliau harus dibawa ke rumah sakit sekarang. Hanya alat bantu napas di sana yang dapat memberinya sedikit waktu lagi.
Dudu sudah meminta tetap di rumah. Namun, Bubu belum sanggup melepaskannya.
Ambulans sudah siap di halaman. Di depan gerbang, massa menutup jalan dari ujung ke ujung.
? Apa yang Bubu lakukan?
* Keluar sendiri dan memohon kepada mereka. | Mungkin mereka mau mendengarkan. -> a_jalan_mohon
* Perintahkan penjaga membubarkan massa. | Lebih cepat, tetapi orang-orang akan terluka. -> a_jalan_paksa
== a_jalan_mohon
@latar dinas malam hujan
@depan massa
@tokoh tengah=walikota:sedih
Bubu keluar tanpa payung dan tanpa penjaga. Ia berlutut di atas jalan yang basah.
{sungai=='diam'} Bubu (tangis): Buku jaga itu benar. Pak Tirta sudah memperingatkan saya, dan saya merahasiakannya. Saya akan mempertanggungjawabkannya.
Bubu (tangis): Besok, Anda boleh mengambil jabatan saya. Malam ini, saya hanya meminta jalan. Suami saya ada di dalam ambulans itu.
Teriakan itu tidak langsung berhenti.
{pidato=='maaf'} Lalu seorang ibu maju. Bubu mengenalinya. Ibu itu pernah memberinya selimut di tepi air banjir. Kali ini, ia merentangkan tangan dan meminta semua orang menepi.
{pidato!='maaf'} Seorang ibu mengintip ke dalam ambulans dan mengenali Dudu, lelaki yang memasak untuknya setelah banjir. Ia menepi, lalu orang di sebelahnya ikut menepi.
@jika pidato=='maaf'&&beli -> a_terbuka
Jalan itu akhirnya terbuka setelah dua puluh menit. Dudu hanya memiliki waktu lima belas menit.
@jeda 1.5
Dokter Laras mematikan sirene. Ambulans itu tidak perlu terburu-buru lagi.
@ke a_jalan_akhir
== a_jalan_paksa
@atur paksa=1
@latar dinas malam hujan
@depan massa
@tokoh tengah=walikota:sedih
Para penjaga maju dengan tongkat dan tameng. Orang-orang berlarian, dan banyak yang jatuh terinjak.
Ambulans itu lewat di antara sandal, payung, dan papan yang patah. Dudu membuka matanya dan melihat ke luar jendela.
Dudu: Bubu, apakah mereka terluka?
@jeda 1.5
Bubu tidak sanggup menjawab. Itu pertanyaan terakhir Dudu.
Ambulans tiba di rumah sakit tepat waktu. Namun, tubuh Dudu sudah terlalu lemah. Ia meninggal sebelum tengah malam.
@ke a_jalan_akhir
== a_jalan_akhir
@musik sedih
@latar bukit pagi
@tokoh kanan=bubu-hitam:pejam
Bubu mengundurkan diri pada hari pemakaman Dudu.
@latar cg-payung pagi
Kiki memayungi Bubu dengan payung yang terlalu besar untuk tangannya. Sekar berdiri di belakang mereka.
@latar bukit pagi
@tokoh kanan=bubu-hitam:pejam
{paksa} Hanya sedikit orang yang datang. Delapan belas orang masih dirawat karena malam itu.
{!paksa} Semua orang yang menutup jalan malam itu datang. Mereka berdiri di kejauhan dan tidak berani mendekat.
@ke buku
== a_jalan_epilog
@latar bukit sore
@musik sedih
@tokoh kanan=bubu-hitam:diam
{izin} Dudu tertular saat memasak di Kampung Bambu. Orang-orang yang menutup jalan itu adalah orang-orang yang pernah makan supnya.
{!izin} Dudu tertular saat memasak untuk pengungsi di pendopo rumah dinas. Orang-orang yang menutup jalan itu adalah orang-orang yang pernah makan supnya.
Sebelum mundur, Bubu menetapkan Hutan Hulu sebagai hutan lindung. Itulah keputusan terakhirnya sebagai wali kota. Pak Senin diadili karena menimbun obat saat wabah.
Setiap sore Bubu datang ke makam Dudu dengan dua mangkuk. Satu untuk dirinya sendiri, satu lagi ditaruh di atas rumput.
Suatu hari, sebuah mangkuk sudah ada di sana ketika ia tiba. Keesokan harinya ada tujuh mangkuk.
Di bawah salah satunya terselip kertas yang sudah kusut: "Jangan lupa makan." Itu tulisan tangan Dudu. Seseorang menyimpannya sejak banjir.
Tidak seorang pun pernah mengaku menaruhnya.
{!paksa} Bubu (pejam): Mereka membuka jalannya, Dudu. Hanya saja, sudah terlambat.
{paksa} Bubu (pejam): Mereka tetap membawakanmu sup, Dudu. Padahal, akulah yang melukai mereka.
@tamat jalan

== bab5_kenalan | Bab 5 | Hari Kedua Belas | Tiga hari kemudian
@latar rs-terang hujan
@depan ranjang-rs
@musik sedih
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:diam
Giliran nomor 214 akhirnya tiba. Dokter Laras menyuntikkan obat itu kepada Dudu pada pukul dua siang.
Dokter Laras (diam): Nyawanya selamat, Bu. Beliau mungkin bangun malam ini. Setelah itu, kita akan tahu akibat demamnya.
@suara telepon
@latar kerja sore hujan
@depan kerja
@musik tegang
{tirta} @tokoh kiri=walikota:sedih kanan=kakek:sedih
{!tirta} @tokoh kiri=walikota:sedih kanan=keuangan:sedih
{tirta} Pak Tirta (sedih): Air bendungan naik lagi, Bu. Pintu air harus dibuka sebelum pukul tujuh, tetapi sawah para petugas akan ikut terendam.
{tirta} Pak Tirta (sedih): Dahulu Balai Kota mengingkari janji ganti rugi kepada mereka. Sekarang mereka hanya mau membukanya jika Ibu sendiri berdiri di sana.
{!tirta} Pak Gembul (sedih): Air bendungan naik lagi, Bu. Pintu air harus dibuka sebelum pukul tujuh, tetapi sawah para petugas akan ikut terendam.
{!tirta} Pak Gembul (sedih): Saya sudah memeriksa buku lama, Bu. Ganti rugi mereka tercatat, tetapi tidak pernah dibayar. Sekarang mereka hanya mau membuka pintu air jika Ibu sendiri berdiri di sana.
Jika pintu air tetap tertutup, tembok itu dapat jebol. Mengungsikan enam ribu orang di hilir memerlukan waktu semalaman.
{!bendungan} Tembok itu baru ditambal setelah banjir, dan tambalannya belum pernah diuji.
{bendungan} Tanggul timur sudah diperbaiki, dan tembok bendungan memang baru. Namun, tembok itu belum pernah menahan air setinggi ini. Tidak seorang pun tahu apakah kekuatannya cukup.
Perjalanan ke bendungan memakan waktu dua jam. Sekarang pukul setengah lima.
{warga<50} Di luar Balai Kota, orang-orang berteriak meminta Wali Kota mundur.
? Ke mana Bubu pergi malam ini?
* Pergi ke bendungan. | Warga di hilir membutuhkan Wali Kota. -> a_ken_pergi
* Kembali ke sisi Dudu sampai ia bangun. | Bubu ingin menjadi orang pertama yang dilihatnya. -> a_ken_tunggu
== a_ken_pergi
@latar bendungan malam hujan
@tokoh tengah=walikota:sedih
Bubu memberi perintah tepat waktu. Pintu air terbuka, dan kampung-kampung di hilir selamat.
@latar rs
@depan ranjang-rs
@musik sunyi
@tokoh kiri=walikota:senang tengah=dudu-sakit:diam
Bubu berlari masuk ke kamar dengan baju yang masih basah. Dudu sudah bangun.
Bubu (senang): Maaf, aku terlambat. Supnya masih dapat dihangatkan, bukan?
@ke a_ken_bangun
== a_ken_tunggu
@atur tunggu=1
@musik sunyi
@latar rs
@depan ranjang-rs
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam
Bubu duduk di tepi tempat tidur. Tepat pukul tujuh, Dudu membuka matanya.
@tokoh kiri=walikota:senang tengah=dudu-sakit:diam
Bubu (senang): Selamat malam. Kamu tidur lama sekali.
@ke a_ken_bangun
== a_ken_bangun
Dudu memandang Bubu dengan sopan, seperti memandang pelanggan baru.
@jeda 1.5
Dudu (diam): Maaf. Apakah kita pernah bertemu?
@musik sedih
@tokoh kiri=walikota:sedih tengah=dudu-sakit:diam kanan=dokter:sedih
Dokter Laras (sedih): Demam itu merusak ingatannya, Bu. Pasien lain yang terlambat diobati juga mengalaminya.
Dokter Laras (sedih): Beliau masih tahu cara memasak. Namun, wajah dan nama orang akan hilang setiap kali beliau tidur.
Bubu (sedih): Kalau begitu, saya akan memperkenalkan diri lagi besok pagi.
Dokter Laras (sedih): Besok, lusa, dan seterusnya, Bu. Seandainya obat itu diberikan paling lambat pada hari kesepuluh, ingatannya mungkin masih utuh.
Dokter Laras (diam): Pada beberapa pasien, ingatan lama kembali sedikit demi sedikit. Pada yang lain, tidak pernah. Saya tidak dapat menjanjikan apa pun.
{tunggu&&!bendungan} @latar banjir pagi
{tunggu&&!bendungan} @tokoh tengah=walikota:sedih
{tunggu&&!bendungan} Malam itu, bendungan jebol karena pintu air tidak dibuka. Enam ribu orang kehilangan rumah, dan dua puluh satu orang meninggal.
{tunggu&&bendungan} @latar bendungan pagi
{tunggu&&bendungan} @tokoh tengah=walikota:sedih
{tunggu&&bendungan} Pintu air tidak pernah dibuka malam itu. Untunglah, bendungan yang dahulu diperbaiki Bubu sanggup menahan semuanya.
@latar balaikota sore
@tokoh tengah=walikota:sedih
{beli} Beberapa hari kemudian, kapal obat dari Pulau Teh tiba. Semua pasien yang masih menunggu sempat tertolong.
{!beli&&rs} Beberapa hari kemudian, obat benar-benar habis. Lebih dari seratus pasien tidak mendapatkannya. Rumah Sakit Bening merawat mereka siang dan malam, tetapi sebelas di antaranya meninggal.
{!beli&&beras} Beberapa hari kemudian, obat benar-benar habis. Lebih dari seratus pasien tidak mendapatkannya. Banyak yang bertahan karena cukup makan, tetapi tujuh belas di antaranya meninggal.
{!beli&&!rs&&!beras} Beberapa hari kemudian, obat benar-benar habis. Lebih dari seratus pasien tidak mendapatkannya. Dua puluh enam di antaranya meninggal.
{sungai!='diam'} Pak Senin diadili karena menimbun obat, dan Hutan Hulu menjadi hutan lindung.
{sungai=='diam'} Pak Senin diadili karena menimbun obat, dan Hutan Hulu menjadi hutan lindung. Bubu juga mengakui bahwa ia pernah merahasiakan peringatan Pak Tirta.
{sungai=='diam'&&warga>=50&&!(tunggu&&!bendungan)} Banyak yang memintanya mundur. Bubu berjanji menyelesaikan masa jabatannya, lalu tidak mencalonkan diri lagi.
{tunggu&&!bendungan} Setelah itu, Bubu mengakui kesalahannya pada malam bendungan jebol, lalu mengundurkan diri.
{warga<50&&!(tunggu&&!bendungan)} Ketika wabah berakhir, Bubu memenuhi permintaan warga dan mengundurkan diri.
{warga<50||(tunggu&&!bendungan)} @latar makan-kecil
{!(warga<50||(tunggu&&!bendungan))} @latar makan
@depan meja
@musik hangat
@tokoh kiri=bubu-rumah:diam kanan=dudu-rumah:diam
{warga<50||(tunggu&&!bendungan)} Bubu dan Dudu pindah ke sebuah rumah kecil di tepi sungai. Bubu hanya membawa dua mangkuk dan barang-barang Dudu.
@benda buku
Di antara barang-barang Dudu, Bubu menemukan buku cokelat itu. Ternyata isinya bukan resep, melainkan semua makan malam mereka. Sekarang hanya Bubu yang mengingatnya.
@jika m2&&!(tunggu&&!bendungan) -> a_halaman
@benda -
Setiap pagi, Dudu bangun tanpa mengenali siapa pun. Bubu menunggu sampai pukul tujuh malam, saat Dudu paling tenang, lalu memperkenalkan diri lagi.
Dua tahun kemudian, Dudu masih memasak sup setiap sore. Ia selalu menaruh dua mangkuk di atas meja.
Setiap hari Minggu, Sekar dan Kiki datang berkunjung. Setiap kali pula mereka memperkenalkan diri kepadanya.
Dudu (diam): Maaf, saya tidak tahu mangkuk ini untuk siapa. Setiap pukul tujuh, tangan saya selalu mengambil dua.
Bubu (senang): Boleh saya duduk di sini?
Dudu (senang): Silakan. Siapa nama Anda?
Bubu (senang): Perkenalkan, aku Bubu.
Dudu (senang): Nama yang bagus. Rasanya saya pernah menyukai seseorang dengan nama itu.
Setiap malam percakapan itu terulang. Setiap malam Bubu tersenyum seolah-olah baru pertama kali mendengarnya.
Setiap pagi, selalu ada bekal di meja dapur. Dudu tidak tahu untuk siapa ia menyiapkannya.
@benda kertas
~ Siapa pun Anda, jangan lupa makan.
@benda -
Dudu (diam): Bu Bubu, jika besok Anda terlambat, jangan khawatir.
Dudu (senang): Supnya akan saya hangatkan.
@tokoh kiri=bubu-rumah:tangis kanan=dudu-rumah:senang
Bubu menunduk dalam-dalam ke arah mangkuknya supaya Dudu tidak melihat wajahnya.
@tamat kenalan

== bab5_dosis | Bab 5 | Kamar Sebelah | Dua hari kemudian
@latar rs-terang pagi
@depan ranjang-rs
@musik hangat
@tokoh kiri=walikota:senang tengah=dudu-sakit:senang
Dudu sudah dapat duduk. Ia bahkan sempat mengeluh tentang bubur rumah sakit.
Dudu (diam): Seharusnya belum ada obat untukku, tetapi aku sudah disuntik. Apakah Pulau Teh mengirimnya lebih cepat?
Bubu hanya tersenyum.
@latar kerja sore
@depan kerja
@musik sedih
@tokoh kiri=walikota:sedih
Siang itu, air bendungan naik lagi. Bubu datang sendiri dan menjanjikan ganti rugi kepada para petugas yang sawahnya akan terendam. Pintu air dibuka tepat waktu.
Ketika ia kembali, meja Sekar kosong. Di atasnya ada surat izin yang sangat pendek.
@benda surat
@jeda 1
~ Saya meminta izin tidak masuk kerja. Anak saya, Kiki, meninggal pagi ini.
@benda lukisan
{tahu} Bubu sudah tahu sejak malam itu bahwa surat ini akan datang. Meskipun begitu, ia tetap membacanya tiga kali.
{!tahu} Bubu membacanya tiga kali. Anak yang namanya tidak ingin ia dengar adalah Kiki.
{aturan=='pejabat'&&!tahu} Sekar berhak didahulukan, tetapi ia tidak pernah memakai hak itu.
{utang} Koran hari itu memuat sumbangan Pak Senin di halaman depan. Tidak ada satu pun yang memuat nama Kiki.
Gambar payung besar itu masih berdiri di mejanya.
? Apa yang Bubu lakukan?
* Katakan yang sebenarnya kepada Dudu. | Ia berhak mengetahuinya. -> a_dosis_jujur
* Sembunyikan hal ini dari Dudu. | Ia baru saja sembuh. -> a_dosis_simpan
== a_dosis_jujur
@atur jujur=1
@latar makan
@depan meja
@musik sunyi
@tokoh kiri=walikota:sedih kanan=dudu-rumah:diam
Tiga hari kemudian, Dudu diizinkan pulang. Bubu menceritakan semuanya saat makan malam. Dudu meletakkan sendoknya.
Dudu (sedih): Kiki tertular karena membantuku membagikan mangkuk, Bubu. Ia tidak pernah mengeluh.
Dudu (sedih): Biasanya ia duduk di kursi ini. Ia selalu meminta wortel lebih banyak.
Bubu (sedih): Aku tidak sanggup kehilangan kamu.
Dudu (sedih): Sekar juga tidak sanggup, Bubu.
@ke a_dosis_pergi
== a_dosis_simpan
@latar makan
@depan meja
@musik sunyi
@tokoh kiri=walikota:sedih kanan=dudu-rumah:sedih
Tiga hari kemudian, Dudu diizinkan pulang dan mendengar kabar kematian Kiki dari juru masak.
Ia memasak sepanci sup, lalu mengantarnya ke rumah Sekar untuk menyampaikan dukacita. Ia pulang tepat pukul tujuh.
Dudu (sedih): Sekar memberitahuku bahwa dosis milik Kiki diambil malam itu. Atas perintah Wali Kota.
Dudu (sedih): Ia bertanya apakah aku sudah sehat, Bubu. Ia benar-benar ingin tahu.
Bubu (sedih): Aku tidak sanggup kehilangan kamu.
@ke a_dosis_pergi
== a_dosis_pergi
Malam itu, mereka makan tanpa berbicara. Keesokan paginya, sisi tempat tidur Dudu sudah rapi.
@latar kamar-terang pagi
@musik sedih
@tokoh kiri=bubu-rumah:sedih
@benda surat
~ Bubu, aku masih mencintaimu. Itulah yang paling berat.
~ Kutinggalkan buku cokelatku. Itu bukan buku resep. Isinya semua makan malam kita.
~ Setiap kali bernapas, aku bertanya-tanya napas siapa yang kupakai. Aku tidak dapat duduk di meja itu lagi, di sebelah kursi Kiki yang kosong.
{jujur} ~ Terima kasih karena kamu berkata jujur kepadaku. Karena itu, aku dapat pergi tanpa membencimu.
{!jujur} ~ Aku dapat memaafkan rasa takutmu. Aku belum dapat memaafkan senyummu pagi itu, ketika aku bertanya dari mana obat itu datang.
@benda -
@tokoh kiri=bubu-rumah:tangis
Bubu membaca surat itu sampai tulisannya tidak terlihat lagi karena air matanya.
@latar kampung sore
@musik hangat
@tokoh tengah=dudu:diam
@depan gerobak
Dudu kembali ke Kampung Bambu. Ia memasak untuk anak-anak yang orang tuanya masih sakit, dan tidak pernah menerima bayaran.
@latar balaikota sore
@musik sedih
@tokoh tengah=walikota:sedih
Bubu menolak tawaran Pak Senin, dan Hutan Hulu tidak ditebang. Pak Senin kemudian diadili karena menimbun obat saat wabah.
{kas>=30} Bubu baru memesan obat tambahan setelah pemakaman Kiki. Persediaan habis sebelum kapalnya tiba.
{kas<30} Kas kota tidak cukup untuk membeli obat tambahan, dan persediaan akhirnya habis.
{rs} Lebih dari seratus pasien tidak mendapat obat tepat waktu. Rumah Sakit Bening merawat mereka siang dan malam, tetapi sebelas di antaranya meninggal.
{beras} Lebih dari seratus pasien tidak mendapat obat tepat waktu. Banyak yang bertahan karena cukup makan, tetapi tujuh belas di antaranya meninggal.
{!rs&&!beras} Lebih dari seratus pasien tidak mendapat obat tepat waktu. Dua puluh enam di antaranya meninggal.
Sekar tidak pernah kembali bekerja, dan ia tidak pernah melapor. "Kiki tidak akan kembali," katanya kepada Dokter Laras.
Dokter Laras juga tidak melapor, tetapi ia tidak pernah lagi memandang Bubu.
Bubu tetap menjadi wali kota. Warga tidak pernah tahu apa yang ia perintahkan malam itu.
{aturan=='akhir'} Ketika warga bertanya mengapa Dudu sembuh, Balai Kota menjawab bahwa demamnya turun sendiri.
{warga<50} Kemarahan warga perlahan mereda setelah wabah berakhir.
{sungai=='diam'} Warga juga tidak pernah tahu bahwa Pak Tirta sudah memperingatkannya sebelum banjir.
Laci meja Bubu penuh dengan kertas bekal dari Dudu. Tidak pernah ada lagi kertas yang baru.
@latar makan malam
@depan meja
@musik sedih
@tokoh kiri=bubu-rumah:sedih
Setiap pukul tujuh malam, Bubu menaruh dua mangkuk di atas meja. Satu mangkuk selalu dingin tanpa tersentuh.
Di sebelahnya, buku cokelat Dudu terbuka pada halaman terakhir. Halaman itu kosong.
@jeda 1.5
Dudu masih hidup. Hanya itulah yang diminta Bubu malam itu.
@tamat dosis

== bab5_fajar | Bab 5 | Harga Sebuah Obat | Keesokan paginya
@latar rs-terang pagi
@depan ranjang-rs
@musik hangat
@tokoh kiri=walikota:senang tengah=dudu-sakit:senang kanan=dokter:senang
Dosis terakhir malam itu tetap diberikan kepada Kiki. Keesokan paginya, pesawat Pak Senin tiba. Dudu mendapat obatnya pada hari kesepuluh.
{!tahu} Baru pada pagi itulah Bubu tahu bahwa anak di kamar sebelah adalah Kiki. Ia duduk lama sekali di mobil dinasnya sebelum sanggup menyapa Sekar.
{aturan=='pejabat'&&!tahu} Sekar berhak didahulukan, tetapi ia tidak tega melewati orang-orang yang sudah mengantre sejak subuh.
Dokter Laras (senang): Obat dari gudang Pak Senin sudah siap disuntikkan, Bu. Semua pasien akan mendapatkannya hari ini. Tidak ada lagi yang perlu mengantre.
@latar kerja siang
@depan kerja
@musik tegang
@tokoh kiri=walikota:sedih kanan=keuangan:sedih
Siang harinya, Pak Gembul masuk dengan wajah bingung.
Pak Gembul (sedih): Dua puluh truk Pak Senin menunggu di kaki Hutan Hulu, Bu. Kata sopirnya, Balai Kota sudah memberi izin. Apakah Ibu mengetahuinya?
Semua obat sudah dibagikan, jadi Pak Senin tidak dapat mengambilnya kembali. Namun, ia masih memegang kontrak itu.
? Apa jawaban Bubu?
* Saya yang memberi izin. Saya akan mencabutnya dan mengakui semuanya. | Hutan Hulu selamat. Bubu akan kehilangan jabatannya. -> a_pulang
* Izinnya sedang saya periksa. Biarkan truk itu masuk dahulu. | Jabatan dan rahasia Bubu aman. Hutan Hulu akan ditebang. -> bab5_kontrak

== bab5_kontrak | Bab 5 | Lereng yang Gundul | Satu tahun kemudian
@latar makan
@depan meja
@musik hangat
@tokoh kiri=bubu-rumah:senang kanan=dudu-rumah:senang
Dudu sudah sembuh. Kiki juga sudah sembuh. Semua pasien sudah pulang ke rumah masing-masing.
Truk kayu turun dari Hutan Hulu setiap hari. Jika ada yang bertanya, Bubu menjawab bahwa izinnya sedang diperiksa. Ia memberikan jawaban yang sama selama setahun.
Bubu hampir percaya bahwa keputusannya tidak merugikan siapa pun.
Dudu (diam): Kamu tidak pernah memberitahuku dari mana obat itu berasal.
Bubu (diam): Seseorang menyumbangkannya.
@suara guntur
@latar longsor malam hujan
@musik tegang
@tokoh tengah=walikota:sedih
Ketika musim hujan tiba, lereng Hutan Hulu sudah gundul. Tidak ada lagi akar yang menahan tanahnya.
Pada tengah malam, lereng itu longsor dan menimbun Kampung Bambu, yang baru saja dibangun kembali.
Di dalam lumpur, tim penyelamat menemukan mangkuk-mangkuk dari dapur umum. Sebagian masih tersusun rapi.
Enam puluh dua orang meninggal. Sebagian dari mereka sembuh dari demam rawa karena obat itu.
@latar kerja-malam malam
@depan kerja
@musik sunyi
@tokoh kiri=walikota:sedih kanan=sekar:sedih
Sekar (sedih): Para penyelidik dari provinsi bertanya siapa yang memberi izin penebangan. Saya menemukan kontrak ini di lemari arsip.
@benda surat
Sekar (sedih): Ini tanda tangan Ibu. Dokter Laras pernah bercerita bahwa Ibu tidak mengambil dosis milik Kiki malam itu. Sekarang saya tahu sebabnya.
Sekar (sedih): Besok pagi mereka akan memeriksa ruangan ini. Saya belum memberi tahu siapa pun.
? Apa yang Bubu lakukan?
* Serahkan kontrak itu kepada penyelidik. | Bubu dan Pak Senin akan dipenjara. -> a_kaca
* Bakar kontrak itu. | Tidak akan ada bukti. Para penyelidik akan mencari orang lain untuk disalahkan. -> a_salah

== a_kaca
@tokoh kiri=walikota:sedih kanan=sekar:sedih
Bubu (sedih): Berikan kepada mereka, Sekar. Katakan bahwa saya sendiri yang menyerahkannya.
@latar penjara
@depan kaca
@musik sedih
@tokoh kiri=bubu-tahanan:sedih kanan=dudu-rumah:diam
Berkat kontrak itu, Pak Senin ditangkap sebelum sempat melarikan diri. Ia dihukum dua puluh tahun penjara. 
Bubu dihukum dua belas tahun penjara. Ia tidak mengajukan banding.
{sungai=='diam'} Di pengadilan, Bubu juga mengakui peringatan Pak Tirta yang dahulu ia rahasiakan.
Waktu kunjungan dibuka pada pukul tujuh malam. Dudu selalu menjadi orang pertama yang datang.
Dudu (diam): Mereka melarangku membawa sup untukmu. Jadi, aku akan makan di sini, dan kamu makan di sana.
Bubu (sedih): Kamu tidak marah?
Dudu (sedih): Aku marah setiap pagi. Lalu hari mulai gelap, dan aku ingat bahwa kamu belum makan.
Musim berganti di balik jendela kecil itu.
@tokoh kiri=bubu-tahanan:diam kanan=dudu-tua:diam
Dudu mulai memakai kacamata, dan bulunya memutih. Jalannya makin pelan, tetapi ia tidak pernah terlambat.
Dudu (senang): Kiki sekarang lebih tinggi daripada aku. Ia yang membawakan mangkukku ke sini.
Bubu (senang): Tiga tahun lagi, aku akan pulang untuk makan malam.
Dudu (senang): Supnya akan kuhangatkan.
@musik sunyi
@tokoh kiri=bubu-tahanan:sedih
@jeda 1.5
Pada tahun kesembilan, kursi di seberang kaca itu kosong pada pukul tujuh. Keesokan harinya, kursi itu kosong lagi.
@tokoh kiri=bubu-tahanan:sedih kanan=kiki-besar:tangis
Pada hari ketiga, Kiki datang sendirian. Ia menempelkan sebuah buku cokelat pada kaca supaya Bubu dapat membacanya.
Kiki (sedih): Paman pergi dalam tidurnya. Mangkuknya sudah ia siapkan di atas meja.
Kiki (sedih): Ibuku yang menemukan buku ini. Di sampulnya tertulis "Buku Resep". Ternyata isinya tentang Ibu Wali Kota, setiap hari.
@benda buku
~ Hari ke-3.104. Bubu makan semangkuk bubur dan setengah potong roti. Ia tampak lebih sehat. Tiga tahun lagi ia pulang. Malam itu, aku akan memasak sup wortel.
@benda -
@tokoh kiri=bubu-tahanan:tangis
Di luar jendela kecil itu, lonceng berbunyi tujuh kali. Bubu tetap duduk di kursinya sampai waktu kunjungan berakhir.
@tamat kaca

== a_salah
@benda -
@tokoh kiri=walikota:sedih
Kertas itu terbakar dalam waktu kurang dari satu menit. Bubu merasa lega, dan perasaan itu membuatnya malu.
{sungai=='diam'} Dahulu ia merahasiakan peringatan Pak Tirta. Sekarang ia menyimpan satu rahasia lagi.
@tokoh kiri=walikota:sedih kanan=keuangan:sedih
Keesokan harinya, para penyelidik menemukan map yang kosong. Hanya dua orang yang memegang kunci lemari arsip: Wali Kota dan sekretarisnya.
Bagi mereka, Wali Kota adalah orang yang menyelamatkan semua pasien. Karena itu, mereka mencurigai Sekar.
Pak Gembul (sedih): Sekar ditangkap, Bu. Mereka menuduhnya menjual izin itu kepada Pak Senin, lalu memusnahkan buktinya.
Pak Gembul (sedih): Pak Senin sudah melarikan diri ke luar negeri. Sekar sendiri tidak mau berkata apa-apa.
Bubu tahu sebabnya. Kiki masih hidup, dan Sekar merasa berutang budi kepada Bubu.
Bubu membuka mulut untuk berbicara. Namun, tidak ada suara yang keluar.
@latar makan malam
@depan meja
@musik sunyi
@tokoh kiri=walikota:sedih kanan=dudu-rumah:sedih
Dudu (sedih): Semalam ada abu di lengan bajumu, Bubu. Hari ini Kiki datang ke dapur dan bertanya kapan ibunya pulang.
Dudu (sedih): Tidak ada yang menyumbangkan obat itu, bukan? Kamu membayarnya dengan Hutan Hulu.
Bubu menatap mangkuknya dan tidak menjawab.
Dudu (sedih): Apakah kamu akan berkata jujur kepada mereka?
Bubu (sedih): Kalau aku jatuh, semua yang kita bangun ikut jatuh.
Dudu mengangguk pelan. Ia mencuci kedua mangkuk, mengeringkannya, lalu memakai jasnya.
@benda buku
@tokoh kiri=walikota:sedih
Buku cokelatnya tertinggal di atas meja. Ternyata itu bukan buku resep, melainkan catatan semua makan malam mereka.
~ Malam ini Bubu pulang tepat waktu, tetapi aku tidak mengenalinya.
@benda -
@latar penjara
@depan kaca
@musik sedih
@tokoh kiri=walikota:sedih kanan=dudu-tahanan:diam
Malam itu, Dudu mengaku bahwa Pak Senin pernah menemuinya di rumah sakit, dan bahwa ia memalsukan tanda tangan istrinya di sana.
Ia juga mengaku mengambil kontrak itu dengan kunci istrinya, lalu membakarnya. Para penyelidik memercayainya.
Bubu (sedih): Mengapa? Kamu tidak melakukan apa pun!
Dudu (diam): Kiki membutuhkan ibunya. Kota ini, katamu, membutuhkan wali kotanya.
Dudu (sedih): Obat itu dibeli untukku, Bubu. Izinkan aku ikut membayarnya.
Sekar dibebaskan sebelum pagi. Ia ingin mengatakan yang sebenarnya, tetapi Dudu memintanya diam. Menurut Dudu, pengakuan itu harus keluar dari mulut Bubu sendiri.
Sekar langsung mengundurkan diri, dan membawa pulang gambar payung milik Kiki.
Bubu masih dapat berkata jujur hari itu. Ia juga masih dapat melakukannya keesokan harinya, dan hari-hari setelahnya.
@latar balaikota siang
@depan massa
@musik hangat
@tokoh tengah=walikota:senang
Ketika masa jabatannya berakhir, Bubu terpilih lagi dengan suara terbanyak sepanjang sejarah kota itu. Warga memuji ketabahannya setelah dikhianati suaminya sendiri.
@latar penjara malam
@depan kaca
@musik sedih
@tokoh kiri=walikota:sedih
Setiap pukul tujuh malam, Wali Kota datang ke penjara dengan dua mangkuk sup.
Dudu tidak pernah keluar untuk menemuinya.
Setiap malam, penjaga menyampaikan pesan yang sama dari Dudu: "Katakan yang sebenarnya dahulu. Setelah itu, kita makan bersama."
Bubu belum pernah sanggup melakukannya.
@tokoh kiri=walikota:tangis
Bubu menunggu sampai kedua mangkuk itu dingin. Tidak ada lagi orang yang akan menghangatkannya.
@tamat salah
== bab5_pesawat | Bab 5 | Sebelum Fajar | Malam yang sama
@latar kerja-malam kelam hujan
@depan kerja
@musik sunyi
@tokoh kiri=walikota:sedih
Bubu menunggu di kantornya. Telepon di mejanya tidak berbunyi sampai pukul tiga dini hari.
@suara telepon
Suara di seberang terdengar gugup. Peneleponnya adalah pilot Pak Senin. Anak pilot itu berada di antrean obat, nomor 289.
Siaran Bubu diputar ulang sampai ke Pulau Teh. Setelah menontonnya, pilot itu dan para penjaga gudang memuat seribu dosis ke dalam pesawat tanpa meminta izin kepada siapa pun.
@latar rs-terang pagi
@depan ranjang-rs
@musik hangat
@tokoh kiri=walikota:senang tengah=dudu-sakit:pejam kanan=dokter:senang
Pesawat itu mendarat sebelum fajar. Di landasan, para pekerja Pak Senin menurunkan petinya satu per satu.
Dokter Laras (senang): Semua obatnya sudah siap disuntikkan, Bu. Ini hari kesepuluh bagi Pak Dudu. Kita tepat waktu. Semua orang tepat waktu.
{!tahu} Di kamar sebelah, Sekar sedang memeluk Kiki. Baru saat itulah Bubu tahu siapa pemilik dosis semalam.
{aturan=='pejabat'&&!tahu} Sekar berhak didahulukan, tetapi ia tidak tega melewati orang-orang yang sudah mengantre sejak subuh.
{tahu} Di kamar sebelah, Kiki sudah duduk dan meminta bubur tanpa daun bawang.
Dudu baru membuka matanya menjelang malam.
Dudu (diam): Aku bermimpi kamu lupa makan.
Bubu (tangis): Aku memang lupa.
Dudu (senang): Kalau begitu, aku harus pulang dan memasak.
@latar balaikota siang
@depan massa
@tokoh tengah=walikota:senang
Dua hari kemudian, air bendungan naik lagi. Bubu datang sendiri dan menjanjikan ganti rugi kepada para petugas yang sawahnya akan terendam. Pintu air dibuka tepat waktu.
Pak Senin diadili karena menimbun obat saat wabah. Hutan Hulu menjadi hutan lindung, dan tidak ada lagi yang dapat menjualnya.
{sungai=='diam'} Pada hari yang sama, Bubu mengakui bahwa ia pernah merahasiakan peringatan Pak Tirta. Ia meminta maaf kepada setiap keluarga, satu per satu.
{sungai=='diam'} Sebagian keluarga memaafkannya. Sebagian lagi menutup pintu, dan Bubu tidak menyalahkan mereka.
@latar makan-2200 malam
@depan meja
@tokoh kiri=walikota:diam kanan=dudu-rumah:senang
Seminggu kemudian, Dudu diizinkan pulang. Hari itu, Bubu mengurus ganti rugi di bendungan dan baru tiba di rumah pada pukul sepuluh malam. Lampu ruang makan masih menyala.
Dudu (senang): Supnya sudah kuhangatkan.
@benda buku
Bubu (diam): Sebenarnya, apa yang selalu kamu tulis di buku itu?
Dudu (diam): Resep.
Bubu (senang): Kamu tidak pandai berbohong.
Dudu (senang): Sungguh. Ini resep makan malam bersamamu. Sampai sekarang belum selesai kutulis.
@latar cg-peluk-2200
Malam itu, tidak ada yang memandang jam.
@tamat pesawat

== bab5_kembali | Bab 5 | Nomor yang Dikembalikan | Hari yang sama
@latar balaikota siang
@depan massa
@musik sunyi
@tokoh tengah=walikota:sedih
Hari itu adalah hari kesepuluh bagi Dudu. Tidak ada lagi yang dapat dilakukan Bubu selain menunggu.
Menjelang siang, Dokter Laras menelepon dan meminta Bubu segera datang ke rumah sakit.
@latar rs-terang siang
@depan ranjang-rs
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam kanan=dokter:diam
Dokter Laras (diam): Pak Dudu masih bertahan, Bu. Namun, bukan itu sebabnya saya menelepon. Lihatlah ke luar jendela.
Di halaman rumah sakit, orang-orang mengantre di depan meja pendaftaran. Mereka tidak meminta obat. Mereka mengembalikan nomor.
@musik hangat
Pagi itu, Sekar bercerita kepada orang-orang di antrean: semalam Bubu dapat mengambil satu dosis untuk suaminya, tetapi tidak melakukannya.
{pidato=='maaf'} Yang paling depan adalah ibu yang pernah memberi Bubu selimut. Anaknya sembuh sendiri sebelum gilirannya tiba.
{pidato!='maaf'} Yang paling depan adalah seorang ibu dari Kampung Bambu. Anaknya sembuh sendiri sebelum gilirannya tiba.
Di belakangnya ada seorang bapak, lalu seorang kakek. Mereka semua sembuh tanpa obat. Nomor ibu itu berlaku untuk hari ini, dan nomor yang lain untuk hari-hari berikutnya.
{beras} Menurut Dokter Laras, beras yang dahulu dibagikan Bubu membuat tubuh mereka cukup kuat untuk melawan demam.
@benda kertas
Banyak yang menulis nomornya di balik kertas kusut yang pernah mereka temukan di bawah mangkuk sup.
~ Jangan lupa makan.
@benda -
Nomor itu dapat dijual dengan harga mahal, tetapi tidak seorang pun menjualnya. Mereka hanya menulis satu nama di sana: Dudu.
{utang} Mereka sudah mendengar tentang uang Pak Senin. Kata mereka, wali kota yang dapat dibeli tidak akan membiarkan suaminya sendiri menunggu.
{aturan=='akhir'} Kata mereka, Bubu boleh menaruh keluarganya di urutan terakhir. Warga tidak harus setuju.
Bubu (tangis): Saya tidak pernah meminta ini.
Dokter Laras (senang): Justru karena itu, Bu.
Hari itu, empat puluh dua nomor dikembalikan. Dudu hanya memerlukan satu. Sisanya diberikan kepada pasien lain yang belum mendapat jatah.
Dudu mendapat obatnya pada pukul empat sore. Tiga hari kemudian, ia sudah mengeluh tentang bubur rumah sakit.
@latar balaikota siang
@depan massa
@tokoh tengah=walikota:senang
{beli} Kapal obat dari Pulau Teh tiba pada minggu yang sama. Semua pasien yang masih menunggu tertolong.
{!beli} Persediaan obat akhirnya habis, dan tidak semua orang tertolong. Bubu menghadiri setiap pemakaman.
Bubu menetapkan Hutan Hulu sebagai hutan lindung, dan Pak Senin diadili karena menimbun obat saat wabah.
{sungai=='diam'} Bubu juga mengakui bahwa ia pernah merahasiakan peringatan Pak Tirta. Ia meminta maaf kepada setiap keluarga, satu per satu.
{sungai=='diam'} Sebagian keluarga memaafkannya. Sebagian lagi menutup pintu, dan Bubu tidak menyalahkan mereka.
Dahulu Balai Kota ingkar janji kepada para petugas bendungan yang sawahnya terendam. Bubu membayar ganti rugi mereka. Ketika air naik lagi, mereka langsung membuka pintu air.
{tirta} @latar cg-meja
{!tirta} @latar cg-meja-tirta
{tirta} Sebulan kemudian, kedua belas kursi di meja makan rumah dinas terisi untuk pertama kalinya.
{!tirta} Sebulan kemudian, sebelas kursi di meja makan rumah dinas terisi. Kursi kedua belas disimpan untuk Pak Tirta, dengan capingnya di sandaran.
Kiki: Paman Dudu, sekarang tidak ada lagi kursi yang jauh!
Dudu: Tidak ada lagi. Sekarang masalahnya adalah wortel. Aku hanya membeli untuk sepuluh orang.
@latar makan-2130 malam
@depan meja
@tokoh kiri=bubu-rumah:senang kanan=dudu-rumah:senang
Setelah semua tamu pulang, Dudu menyerahkan buku cokelatnya kepada Bubu. Isinya bukan resep, melainkan semua makan malam mereka.
@benda buku
~ Hari ini, meja kami penuh. Bubu meminta tambah. Besok kami hanya berdua lagi, dan aku tidak sabar menunggunya.
@tamat kursi12

== a_pulang
@latar balaikota sore
@depan massa
@musik sunyi
@tokoh tengah=walikota:sedih
Sore itu, Bubu berdiri di depan warga tanpa naskah.
Bubu (sedih): Semalam saya menukar Hutan Hulu dengan obat. Siang ini saya mencabut izin itu. Hutan itu milik Anda, dan saya tidak berhak menjualnya.
Bubu (sedih): Saya juga tidak berhak menyembunyikannya. Mulai hari ini, saya tidak pantas lagi memimpin kota ini.
{sungai=='diam'} Bubu juga mengakui peringatan Pak Tirta yang dahulu ia rahasiakan. Tidak ada lagi yang ia simpan.
Dua puluh truk itu pulang dengan bak kosong. Pak Senin ditangkap malam itu juga karena menimbun obat dan memeras wali kota.
Dua hari kemudian, air bendungan naik lagi. Bubu bukan lagi wali kota, tetapi ia tetap datang dan meminta para petugas membuka pintu air. Mereka membukanya.
@latar rs malam
@depan ranjang-rs
@musik hangat
@tokoh kiri=bubu-rumah:sedih tengah=dudu-sakit:diam
Dudu (diam): Jadi, kamu kehilangan pekerjaanmu karena aku.
Bubu (sedih): Aku kehilangannya karena diriku sendiri. Kamu marah?
Dudu (diam): Sedikit. Seharusnya kamu bertanya kepadaku dahulu.
Dudu (senang): Namun, ada kabar baik. Sekarang kamu tidak punya alasan untuk pulang terlambat.
@latar kampung sore
@depan gerobak
@tokoh kiri=bubu-lama:senang kanan=dudu:senang
Hakim tidak memenjarakan Bubu karena tidak sebatang pohon pun sempat ditebang. Ia dihukum bekerja untuk warga selama satu tahun.
Bubu menjalani hukumannya di dapur umum Kampung Bambu. Setelah selesai, ia tidak pergi ke mana-mana.
Mereka membeli kembali gerobak lama mereka. Bubu masih memberi terlalu banyak garam, dan Dudu masih menulis lelucon buruk di bawah setiap mangkuk.
Setiap hari Minggu, Sekar dan Kiki datang dari pusat kota. Kiki selalu meminta wortel lebih banyak.
Bubu (diam): Kamu masih menulis di buku cokelat itu?
@benda buku
~ Hari ini Bubu pulang pukul tujuh. Kemarin juga. Sepertinya besok juga.
@latar cg-sungai malam
Ketika malam turun, mereka menutup gerobak dan duduk di tepi sungai. Sisa supnya tepat dua mangkuk.
Dudu: Hari ini kita beruntung lagi.
Bubu: Kamu menyisihkannya sebelum kita mulai berjualan, bukan?
Dudu: Tentu saja.
@tamat pulang

== a_terbuka
Warga mendengarkan ibu itu. Jalan terbuka dalam empat menit.
Sepanjang jalan ke rumah sakit, orang-orang berdiri di tepi dan menyalakan lampu senter supaya ambulans itu tidak perlu melambat.
@latar rs kelam hujan
@depan ranjang-rs
@musik sunyi
@tokoh kiri=walikota:sedih tengah=dudu-sakit:pejam
Alat bantu napas mempertahankan nyawa Dudu selama empat hari. Bubu menepati janjinya dan mengundurkan diri, lalu tidak pernah meninggalkan kamar itu.
@latar rs-terang pagi
@depan ranjang-rs
@musik hangat
@tokoh kiri=bubu-rumah:senang tengah=dudu-sakit:diam kanan=dokter:diam
Pada hari kelima, kapal obat yang dahulu dipesan Bubu akhirnya tiba. Dudu pun mendapat obatnya.
Dokter Laras (diam): Beliau selamat, Bu. Namun, demam itu telanjur merusak indra perasanya. Beliau tidak akan dapat mencicipi makanan lagi.
Dudu (diam): Jadi, aku tidak akan tahu jika supmu terlalu asin?
Bubu (tangis): Tidak akan pernah.
Dudu (senang): Syukurlah.
@latar balaikota siang
@depan massa
@tokoh tengah=bubu-rumah:diam
Sebelum mengundurkan diri, Bubu menetapkan Hutan Hulu sebagai hutan lindung. Itulah keputusan terakhirnya sebagai wali kota. Pak Senin diadili karena menimbun obat saat wabah.
{sungai=='diam'} Bubu juga meminta maaf kepada keluarga korban banjir, satu per satu, karena pernah merahasiakan peringatan Pak Tirta.
@latar kampung sore
@depan gerobak
@tokoh kiri=bubu-lama:senang kanan=dudu:senang
Setahun kemudian, mereka berjualan sup lagi di Kampung Bambu. Dudu memasak, dan Bubu bertugas mencicipi.
Dudu (senang): Bagaimana rasanya?
Bubu (senang): Terlalu asin.
Dudu (senang): Bagus. Berarti rasanya sama dengan buatanmu.
Pelanggan pertama mereka setiap pagi adalah ibu yang dahulu merentangkan tangannya di tengah jalan. Ia tidak pernah diizinkan membayar.
@benda buku
Pada malam hari, Dudu masih menulis di buku cokelatnya. Bubu akhirnya boleh membacanya.
~ Aku tidak dapat mengecap sup lagi. Jadi, sekarang aku mencatat wajah Bubu ketika mencicipinya. Ternyata itu lebih enak.
@tamat terbuka

== a_halaman
@benda -
@tokoh kiri=bubu-rumah:diam kanan=dudu-rumah:diam
Sejak malam itu, Bubu membacakan satu halaman setiap pukul tujuh. Yang paling sering ia baca adalah halaman tentang malam hujan itu.
Dudu selalu mendengarkan dengan sopan, seperti mendengarkan cerita orang lain.
Delapan belas bulan berlalu. Buku itu sudah selesai dibacakan, lalu diulang dari awal.
@benda buku
~ Malam hujan. Bubu pulang, lalu listrik padam. Malam ini aku tidak takut.
@benda -
Dudu (diam): Lalu aku menggeser kursiku lebih dekat.
@jeda 1.5
Bubu berhenti membaca. Kalimat itu tidak ada di dalam buku.
Bubu (sedih): Apa yang kamu katakan?
Dudu (diam): Lilinnya hampir habis. Kamu menghitung atap rumah, tetapi kamu tidak mau mengaku.
Bubu (tangis): Siapa namaku?
Dudu (senang): Bubu. Supnya sudah dingin. Sini, kuhangatkan.
{warga<50} @latar cg-peluk-kecil
{warga>=50} @latar cg-peluk
@jeda 1
Tidak semua ingatan Dudu kembali. Ia tetap tidak ingat pelantikan itu, begitu pula nama jalan di depan rumah mereka.
Namun, sejak malam itu, setiap pagi ia tahu siapa yang tidur di sebelahnya.
{warga<50||(tunggu&&!bendungan)} @latar makan-kecil
{!(warga<50||(tunggu&&!bendungan))} @latar makan
@depan meja
@tokoh kiri=bubu-rumah:senang kanan=dudu-rumah:senang
Buku cokelat itu sudah penuh. Dudu membeli buku yang baru, dan menulis halaman pertamanya malam itu juga.
@benda buku
~ Hari pertama. Bubu pulang tepat pukul tujuh. Besok pagi, aku masih akan mengingatnya.
@tamat halaman

`;
if (typeof module !== 'undefined') module.exports = { AKHIR, JEJAK, ORANG, NASKAH };
