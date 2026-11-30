# Naskah 01 — "Kamu Tidak Kecanduan HP"

Format: 9:16, narasi Cartesia, grafik dari kode. Mekanik mengikuti `reference-breakdown.md`
(hook kontrarian → balik mitos → mekanisme → pukulan ke "kamu" → daftar → pasangan "bukan X, tapi Y" → cliffhanger).

Sumber gagasan: Peter Wessel Zapffe (filsuf Norwegia, 1899–1990), esai *Den sidste Messias*
("Mesias Terakhir"), terbit 1933 di jurnal *Janus*. Isinya: kesadaran manusia berkembang berlebihan,
seperti tanduk rusa raksasa, dan manusia bertahan dengan empat mekanisme: **isolasi, jangkar
(anchoring), distraksi, sublimasi**.

Satu baris = satu caption di layar. Baris kosong = jeda lebih panjang.
Versi polos untuk ditempel ke Cartesia: `naskah-01-zapffe.txt`.

---

### [0:00] HOOK
Kamu tidak kecanduan HP.
Kamu sedang membius diri.
Dan kebiasaan itu jauh lebih tua dari HP.
Lebih tua dari kota.
Setua kesadaran manusia itu sendiri.

### [0:12] BALIK MITOS
Orang bilang kita sibuk karena hidup menuntut kita sibuk.
Tahun 1933, seorang filsuf Norwegia menulis jawaban yang jauh lebih gelap.
Namanya Peter Wessel Zapffe.
Menurutnya, kita tidak sibuk karena hidup terlalu berat.
Kita sibuk… karena kita tidak sanggup diam.

### [0:30] MEKANISME
Zapffe bercerita tentang rusa raksasa zaman es.
Tanduknya terus tumbuh. Makin besar. Makin megah.
Sampai, menurut Zapffe, tanduk itulah yang menyeret mereka punah.
Senjata terbaiknya berubah jadi beban terberatnya.

Manusia punya tanduk yang sama.
Bukan di atas kepala.
Di dalam kepala.
Namanya kesadaran.

Hewan lain hidup di dalam detik ini.
Manusia hidup di masa lalu. Di masa depan. Di "bagaimana kalau".
Di mimpi buruk yang belum terjadi.
Kita satu-satunya makhluk yang tahu suatu hari kita akan mati…
dan tetap harus bangun pagi.

### [1:00] PUKULAN KE "KAMU"
Pernah coba diam lima menit?
Tanpa musik. Tanpa layar. Tanpa siapa-siapa.
Ada sesuatu yang pelan-pelan naik ke permukaan.
Kamu sementara.
Kamu rapuh.
Kamu sendirian.

Kita tidak takut sepi.
Kita takut pada apa yang terdengar saat sepi.

### [1:18] PERTAHANAN
Jadi pikiran melakukan apa yang dilakukan hewan yang ketakutan.
Ia membangun benteng.
Zapffe menemukan empat.
Dan hari ini, kamu sudah memakai setidaknya tiga.

Yang pertama: isolasi.
Pikiran yang mengganggu dibuang begitu saja.
"Udah, jangan dipikirin."
"Jalani aja."
Itu bukan kedewasaan.
Itu pintu yang dikunci dari dalam.

Yang kedua: jangkar.
Kita mengikat diri pada sesuatu yang terasa kokoh.
Karier. Status. Nama baik. Orang yang kita cintai.
Bukan karena semua itu salah.
Tapi karena tanpa jangkar, kita hanyut.
Dan saat jangkarnya patah… dipecat, ditinggal, gagal…
yang runtuh bukan cuma rencana.
Yang runtuh adalah dirimu.

Yang ketiga: distraksi.
Isi setiap detik.
Kerja. Nongkrong. Scroll.
Video berikutnya. Notifikasi berikutnya.
Bukan karena kita bosan.
Tapi karena kalau berhenti… kita harus mendengar.

### [2:15] BUKAN X, TAPI Y
Kamu tidak sedang istirahat. Kamu sedang menunda.
Kamu tidak sedang sibuk. Kamu sedang bersembunyi.
Kamu tidak sedang hidup.
Kamu sedang menghindari pertanyaan tentang hidup.

### [2:30] CLIFFHANGER
Tapi Zapffe bilang, masih ada satu cara lagi.
Cara keempat.
Yang paling langka.
Satu-satunya yang tidak lari dari rasa sakit… tapi mengubahnya.
Dari cara itulah lahir musik, puisi, dan lukisan terindah yang pernah dibuat manusia.
Masalahnya…
Zapffe sendiri tidak percaya itu cukup.
Karena di akhir esainya, ia menulis satu kalimat
yang sampai hari ini masih membuat orang tidak bisa tidur…

*(potong di sini, tanpa penutup. Teks layar terakhir: "BAGIAN 2")*

---

## Hook alternatif (untuk A/B test, ganti 2 baris pertama)

1. Kamu tidak kecanduan HP. / Kamu sedang membius diri. *(utama)*
2. Ada alasan kenapa kamu tidak bisa diam lima menit tanpa membuka HP. / Dan alasannya berumur ribuan tahun.
3. Tahun 1933, seorang filsuf menulis esai / yang menjelaskan kenapa kamu scroll sampai jam dua pagi.
4. Kesadaran bukan hadiah. / Kesadaran adalah tanduk yang tumbuh terlalu besar.
5. Kamu tidak sibuk. / Kamu sedang bersembunyi.

Hook 2 dan 3 membutuhkan sedikit penyesuaian di baris ke-3 sampai ke-5 (hapus "Dan kebiasaan itu jauh lebih tua…").

## Caption posting

> Seorang filsuf menulis ini tahun 1933, jauh sebelum ada HP. Kamu pakai yang mana? 1, 2, atau 3?
> #filsafat #filsafatkehidupan #overthinking #psikologi #zapffe

Pertanyaan "1, 2, atau 3?" sengaja memancing komentar.

## Catatan untuk Cartesia

- Pakai model yang mendukung bahasa Indonesia (cek daftar bahasa model Sonic yang kamu pakai), suara
  pria rendah dan tenang. Kecepatan sedikit di bawah normal; referensi berjalan ±160 kata/menit dalam bahasa
  Inggris, untuk bahasa Indonesia targetkan ±130–140.
- Pelafalan: di file `.txt` nama ditulis **"Zapfe"** (bukan "Zapffe") supaya tidak dieja huruf per huruf.
  Dengarkan "Peter Wessel"; kalau terdengar aneh, tulis "Péter Wésel".
- Jeda sudah diatur lewat baris baru dan "…". Kalau model kamu mendukung tag jeda (mis. `<break time="800ms"/>`),
  boleh ditambahkan di baris kosong. Cek dulu di dokumentasi Cartesia; kalau tidak didukung, tag itu akan ikut dibacakan.
- Render per bagian (### di atas), bukan sekaligus, supaya mudah diulang jika ada satu kalimat yang intonasinya salah.

## Cek fakta

| Klaim di naskah | Status |
|---|---|
| Zapffe filsuf Norwegia, esai 1933 | Benar: *Den sidste Messias*, jurnal *Janus*, 1933 |
| Analogi rusa raksasa zaman es dengan tanduk berlebihan | Benar, ada di esai (Megaloceros / "rusa Irlandia"). Naskah memakai "menurut Zapffe" karena paleontologi modern meragukan bahwa tanduk itu penyebab kepunahan |
| Empat mekanisme: isolasi, jangkar, distraksi, sublimasi | Benar, urutan sesuai esai |
| Contoh jangkar (karier, status, dll.) | Adaptasi modern. Di esai, Zapffe juga menyebut Tuhan, gereja, negara, moral; sengaja tidak dipakai |
| Sublimasi = mengubah rasa sakit menjadi karya seni | Benar; Zapffe bahkan menyebut esainya sendiri sebagai contoh sublimasi (bisa jadi bahan Bagian 2) |
| "Kalimat terakhir" esai | Kesimpulan antinatalis ("kenali dirimu, jangan berketurunan, biarkan bumi sunyi setelahmu"). **Bagian 2 harus hati-hati**: sajikan sebagai pandangan Zapffe yang kontroversial, beri sanggahan (Camus, Frankl), dan hindari nada yang terdengar putus asa |
