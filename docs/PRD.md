# PRD — Racikin (MVP)

> **Racikin** — *"Racik ide jadi cuan."*
> Co-founder AI di saku buat yang mau mulai (atau lagi jalanin) usaha F&B.

Versi: 0.1 (MVP) · Status: Draft · Studi kasus pertama: TAHGUY (tahu guyur, Cimahi)

---

## 1. Masalah
Calon pengusaha F&B (terutama anak muda & UMKM rumahan) biasanya:
- Punya ide, tapi nggak tahu idenya layak atau nggak.
- Nggak punya RAB, modal sering bocor ke hal yang nggak penting.
- Bingung branding, bingung mulai dari sosmed atau GoFood dulu.
- Nggak nyatet keuangan → nggak tahu sebenarnya untung atau rugi.
- Posting sosmed angin-anginan, nggak ada jadwal.

Tools yang ada terpisah-pisah (Canva, Excel, aplikasi kasir, ChatGPT) dan semuanya generik.

## 2. Solusi
PWA berbasis AI yang menemani user dari **ide → modal → brand → launching → pembukuan → rutin harian**, di mana semua output AI dipersonalisasi dari **Profil Bisnis** user (jenis F&B, konsep jualan, lokasi, target pasar, modal, waktu, skill).

## 3. Target User (MVP)
- **Fokus: F&B saja** (makanan berat, jajanan, minuman/kopi, dessert, frozen food, katering).
- Persona utama: "Raka", 22–30 th, mau buka usaha kuliner pertama dengan modal Rp 3–30 jt, aktif di HP, sosmed-savvy, belum ngerti keuangan.
- Persona kedua: pemilik UMKM F&B yang sudah jalan tapi pembukuan & konten berantakan.

## 4. Gaya & Prinsip Produk
- Bahasa **santai ala anak muda** ("kamu", "gas", "cuan"), tapi tetap jujur & jelas.
- Mobile-first, bisa di-install (PWA), bisa dipakai offline untuk input kas.
- AI bantu, user tetap pegang kendali: semua hasil AI bisa diedit.
- Setiap layar ada aksi berikutnya yang jelas (guided journey).

## 5. Ruang Lingkup MVP

| # | Modul | Fitur MVP | Kriteria selesai |
|---|---|---|---|
| 0 | Profil Bisnis (onboarding) | Wizard singkat: ide, jenis F&B, konsep, lokasi, target pasar, modal, harga rencana, waktu, skill | Profil tersimpan & dipakai semua prompt AI; bisa diedit |
| 1 | Analisa Ide | Skor kelayakan 0–100, ringkasan, persona, SWOT, kompetitor, pembeda, estimasi harga/HPP/margin, risiko, langkah validasi | Hasil tersimpan, bisa dianalisa ulang |
| 2 | RAB & Modal | RAB AI per kategori (wajib/opsional), mode hemat, edit item, input **realisasi**, total vs modal, biaya bulanan, kalkulator **BEP** | Total rencana vs realisasi vs modal terlihat jelas |
| 3 | Brand Kit | Opsi nama, tagline, brand story, tone, palet warna, font, konsep logo, ide menu, ide kemasan; pilih & simpan brand aktif | Nama/tagline terpilih dipakai di modul lain |
| 4 | Aktivasi | Checklist per channel (IG, TikTok, Google Maps, WA Business, GoFood, GrabFood, ShopeeFood), rencana launching 4 minggu, deskripsi menu untuk ojol | Checklist bisa dicentang & progres tersimpan |
| 5 | Pembukuan (Kas) | Input manual, **input cepat teks bebas** ("jual 25 porsi @12rb, beli tahu 50rb") → AI jadi transaksi, laporan bulanan (masuk/keluar/laba, per kategori, grafik harian), insight AI, export CSV | Laporan bulan berjalan akurat dari data |
| 6 | Jadwal Konten | Kalender konten 14/30 hari (platform, pilar, format, ide, hook, caption, hashtag, jam), tandai selesai, tugas hari ini di Beranda, generator caption | User tahu "hari ini posting apa" |
| + | Mentor AI | Chat tanya apa saja, dengan konteks profil + ringkasan data | Jawaban menyebut konteks bisnis user |
| + | Beranda | Progres journey 6 langkah, ringkasan kas, tugas konten hari ini, aksi cepat | — |
| + | Setelan | Mode AI (Demo / Online), export/import data JSON, reset | — |

### Fase 2 (selesai)
- Login email + password (Supabase Auth), halaman Akun, lupa password.
- Sinkron data ke cloud antar perangkat (dokumen JSON per user, RLS), tetap offline-first, dialog saat konflik.
- AI Online wajib login + kuota per user (default 6/menit, 60/hari).

### Fase 3: Stok & Resep (selesai)
- Resep per menu dengan HPP/porsi & margin otomatis dari harga bahan; resep bisa disusun AI.
- Stok bahan: beli (otomatis ke Kas), opname, riwayat, peringatan menipis di Beranda.
- Catat penjualan per menu: stok berkurang sesuai resep + pemasukan masuk Kas.
- HPP resep dipakai di kalkulator BEP dan konteks Mentor AI.

### Fase 4: Pelanggan Setia (selesai)
- Kartu stempel digital per pelanggan, link dikirim via WhatsApp & dibuka tanpa login.
- Stempel otomatis dari Catat penjualan (dengan minimal belanja), tukar hadiah.
- Daftar "ajak balik" (≥ 21 hari tidak datang) + pesan WA terisi otomatis, template bisa ditulis AI.
- Metrik terkait: % pelanggan yang kembali dalam 30 hari (north star game TAHGUY).

### Fase 5: Studio Brand (selesai)
- Logo 4 gaya + materi visual otomatis dari brand kit: stiker kemasan, mockup kemasan & kantong, mockup booth, spanduk, papan menu, poster, feed & story.
- Unduh PNG resolusi cetak & SVG (font ter-embed); teks promosi bisa ditulis AI.

### Fase 6: Kasir / POS (selesai)
- Jual langsung dari daftar menu (resep): keranjang, diskon, pelanggan, metode bayar, kembalian, struk WA.
- Otomatis tersambung ke Kas (gabungan harian per metode), stok bahan, dan kartu stempel; batal order mengembalikan semuanya.
- Rekap harian: omzet, jumlah & rata-rata order, per metode, menu terlaris.

### Fase 7: Harga khusus order online (selesai)
- Komisi & markup per platform (GoFood, GrabFood, ShopeeFood), harga manual per menu, saran markup agar untung sama dengan di toko.
- Kasir memilih saluran; Kas mencatat penjualan kotor + komisi sebagai pengeluaran; rekap menampilkan bersih.

### Fase 8: Mode tim / karyawan (selesai)
- Pemilik mengundang karyawan pakai kode/link (peran Kasir atau Manajer), bisa ubah peran & mengeluarkan anggota.
- Kasir hanya melihat Kasir, Pelanggan & Stok; data keuangan & perencanaan tidak dikirim ke perangkatnya (dibatasi di server).
- Sinkron diganti jadi penggabungan otomatis per item + versi dokumen, jadi beberapa HP bisa jualan bersamaan tanpa data hilang.
- Order mencatat nama kasir; rekap harian per kasir.

### Fase 9: Pengingat & notifikasi (selesai)
- Push notification ke HP (Web Push): jadwal posting hari ini, bahan menipis, pelanggan perlu diajak balik (mingguan), rekap tutup kasir.
- Preferensi per perangkat (jenis & jam), mengikuti zona waktu perangkat; kasir hanya menerima stok & rekap.
- Dijadwalkan pg_cron tiap 15 menit; tanpa layanan pihak ketiga & tanpa secret tambahan.

### Fase 10: Shift & tutup kasir (selesai)
- Buka shift dengan modal laci, catat uang keluar/masuk laci, tutup shift dengan hitung uang fisik → selisih per shift & per kasir.
- Opsi wajib buka shift sebelum jualan; pemilik bisa menutup shift kasir lain.

### Fase 11: Laporan laba rugi (selesai)
- Laba rugi bulanan (pendapatan, HPP dari resep atau belanja, biaya, laba kotor/usaha/bersih, arus kas), pembanding periode yang sama bulan lalu.
- Grafik laba 6 bulan, menu paling untung/tipis, catatan otomatis, cetak PDF & CSV.

### Fase 12: Belanja & supplier (selesai)
- Daftar belanja otomatis dari pemakaian & stok, per supplier, kirim via WA, catat hasil belanja (stok, harga, Kas).
- Data supplier, riwayat harga bahan & dampak kenaikan harga ke HPP menu.

### Fase 13: Mode dapur (selesai)
- Opsional: pesanan Kasir (dengan nama/meja & catatan) tampil realtime di layar dapur Baru → Dimasak → Siap; kasir dapat kabar siap diambil.
- Peran tim Dapur (hanya layar dapur, tanpa data penjualan).

### Fase 14: Pesan lewat meja / QR (selesai, opsional)
- QR per meja → pelanggan pesan dari HP (menu, keranjang, checkout, bayar di kasir atau digital simulasi), status pesanan.
- Pesanan masuk realtime ke Kasir (terima/tolak), lanjut ke Kas, stok, shift & dapur. Harga dihitung server.
- Berikutnya: hubungkan pembayaran digital ke payment gateway sungguhan (mis. QRIS via Midtrans/Xendit) lewat webhook.

### Fase 15: Foto menu (selesai, opsional)
- Upload foto per menu, percantik otomatis (gratis) atau pakai AI (Gemini, butuh billing), bandingkan sebelum simpan.
- Foto tampil di Kasir, Stok & menu pelanggan QR meja.

### Fase 16: Varian & topping (selesai)
- Grup pilihan (pilih satu / banyak + maks, wajib/opsional) yang dipakai ulang di banyak menu; tiap pilihan punya harga tambahan, bahan tambahan, dan status habis.
- Terhubung ke Kasir (sheet pilihan), harga online, stok & batal order, struk/WA, tiket dapur, rekap harian, laporan laba rugi (HPP pilihan), dan pesan lewat meja (validasi & harga di server).
- Berikutnya (belum): pilihan yang mengganti bahan resep atau mengalikan porsi (ukuran L = 1,5×).

### Fase 17: Usaha yang sudah jalan, tahap A (selesai)
- Pilihan tahap di onboarding (baru ide / udah jalan), profil versi usaha berjalan (lama usaha, omzet, karyawan, saluran, masalah utama), langkah Beranda yang disesuaikan & diurutkan menurut masalah utama, halaman Bisnis versi "Usahamu", tawaran naik tahap setelah 14 hari jualan.
- Berikutnya: tahap C (lihat Fase 19).

### Fase 18: Usaha yang sudah jalan, tahap B (selesai)
- Input menu cepat & bahan/stok cepat dari teks atau foto (AI Online: task `parse_menu` / `parse_bahan` dengan foto; Mode Demo: parser lokal), layar cek sebelum simpan, menu/bahan yang sudah ada dicocokkan (update, tidak dobel).
- Saldo kas awal + saldo sekarang di Kas & Beranda; langkah Beranda "udah jalan" diperbarui.

### Fase 19: Usaha yang sudah jalan, tahap C bagian 1: Cek kesehatan usaha (selesai)
- Skor + 10 pemeriksaan dari data asli 30 hari (untung, menu rugi, resep, tren omzet, jam rame/sepi, online vs komisi, stok & susut, arus kas, pelanggan balik, selisih kasir), prioritas sesuai masalah utama, sambung ke Mentor AI.
- Bagian 2 (selesai, lihat Fase 20).

### Fase 20: Usaha yang sudah jalan, tahap C bagian 2: Impor penjualan lama (selesai)
- Impor CSV / tempel dari spreadsheet, kolom ditebak otomatis & bisa diubah, ringkasan sebelum simpan, hari yang sudah ada dilewati, Kas + komisi + menu baru opsional, bisa dibatalkan.

### Fase 21: Promo & voucher (selesai)
- Diskon order / diskon menu / beli X gratis Y, aturan tanggal-hari-jam-saluran, kode voucher + kuota, otomatis di Kasir (tidak numpuk), statistik per promo, laporan, info promo di menu QR.
- Berikutnya (belum): promo dihitung di server untuk pesan meja; kuota voucher per pelanggan; paket bundling.

### Fase 22: Integrasi WhatsApp lewat wa.me (selesai)
- Nomor WA usaha & pemilik, link & QR "Pesan via WA", daftar menu siap kirim, broadcast pelanggan per kelompok, order dari chat WA ke Kasir, rekap harian & tutup shift ke pemilik.
- Berikutnya (opsional): WhatsApp Business API resmi (kirim otomatis & pesan masuk) setelah ada akun Meta Business + monetisasi.

### Fase 23: Dashboard admin platform (selesai)
- `#/admin` read-only untuk manajemen Racikin: ringkasan platform, adopsi fitur, pendaftar, daftar & detail merchant (termasuk omzet & email pemilik), status berisiko berhenti, CSV. Akses lewat `platform_admins` + fungsi `admin_*` di server.
- Berikutnya (opsional): aksi admin (catatan/tag merchant, atur kuota AI per merchant, kirim pengumuman), metrik retensi kohort.

### Fase 24: Panduan perizinan (selesai)
- `#/izin`: NIB, PIRT, halal, SLHS, merek. Rekomendasi per jenis usaha & menu, langkah, dokumen, link resmi, status & nomor izin, masa berlaku + pengingat di Beranda, konteks Mentor AI. Tanpa server baru (data di dokumen usaha).
- Berikutnya (opsional): panduan per daerah, pengingat push untuk izin yang mau habis.

### Fase 25: Varian yang mengubah resep (selesai)
- Pilihan varian bisa mengalikan porsi resep (Jumbo 1,5×, bahan kemasan tidak ikut dikali) dan mengganti / menghilangkan bahan resep (susu oat, tanpa gula). Stok, HPP per menu, rekap `opsiMenu`, laporan & cek kesehatan ikut. Data contoh: Es Teh Jumbo 1,5× porsi, pilihan "Tanpa gula".
- Tanpa perubahan server (harga tetap dari harga tambahan; pesan meja ikut otomatis).

### Data contoh tumbuh 3x + karyawan (selesai)
- Generator `js/dummy.js`: tren 60 hari tumbuh ±3× (omzet, order & belanja), belanja mengikuti pemakaian sekitar hari itu, frozen food tempo (utang supplier), 5 karyawan dengan jadwal shift, absen, gaji & kasbon karyawan; gaji tidak lagi dicatat manual di Kas.
- Merchant demo TAHGUY (akun tes pemilik.tahguy) diisi ulang dengan generator ini sampai 20 Nov 2026 (skala 0,7 supaya muat batas dokumen 2 MB): omzet ±Rp443rb → Rp1,31jt per hari, order 15 → 47 per hari, belanja 2 minggu Rp2,5jt → Rp7,4jt. Brand, meja, ide, RAB, BEP, aktivasi, izin & setelan dipertahankan; pelanggan & token kartu stempel lama tetap. Dokumen lama dicadangkan di `private.cadangan_user_data`.
- Catatan: dokumen usaha dibatasi 2 MB; usaha dengan ±70 order/hari mulai mendekati batas karena detail order 30 hari disimpan di dokumen. Kalau merchant nyata sampai sebesar itu, pindahkan detail order ke tabel sendiri atau perpendek masa simpan.

### Fase 48: Catat bahan terbuang & susut (selesai)
- Tombol **Buang** di tiap bahan (sebab: basi, rusak, gosong / gagal masak, salah pesanan, tester / makan karyawan, lainnya + catatan): stok berkurang, nilai rupiah ikut tercatat, Kas nggak berubah. Kartu "Terbuang 30 hari terakhir" di Stok, kartu **Bahan terbuang & susut** di Laporan (per sebab, per bahan, selisih hitung fisik, % dari pemakaian), cek kesehatan ikut menghitungnya. Data contoh punya bahan terbuang ±1–3%. Logika di `js/susut.js`.

### Fase 47: Satuan & kemasan diatur admin (selesai)
- Dashboard admin → Satuan & kemasan: tambah / ganti / hapus satuan bahan (gram, ml, pcs dikunci), kata lain untuk impor teks, saran nama kemasan. App memakai daftar dari server (cache di HP, bawaan kalau offline pertama kali). Migrasi `satuan_bahan`.

### Fase 46: Isi per kemasan beli (selesai)
- Satuan baru **renceng**. Kolom isi per kemasan + nama kemasan di bahan (dus / tray / kotak / pak / renceng ...): tampil di stok & form beli (tombol 1/2/3/5 dus), daftar belanja & pesan WA supplier per kemasan.

### Fase 45: Data contoh saldo & demo multi-cabang (selesai)
- Data contoh: saldo pelanggan aktif (isi, bayar pakai saldo, simpan kembalian, tarik), opsi cabang muda (`hari`, `seed`, `denganTim`). Akun demo TAHGUY: cabang utama dilanjutkan s/d hari ini + saldo 6 langganan, cabang baru TAHGUY Dago (21 hari, menu sama, transfer bahan dari utama).

### Fase 44: Pengingat push per cabang (selesai)
- Pemilik multi-cabang dapat pengingat dari semua cabang (judul + nama cabang, penanda terkirim per cabang); klik notifikasi membuka cabang yang benar (`?cabang=`, pindah cabang aman lewat sinkron dulu).

### Fase 43: Transfer stok antar cabang (selesai)
- Kirim bahan dari cabang yang lagi dibuka ke cabang lain: stok asal berkurang, stok tujuan bertambah, riwayat stok alasan "transfer" di dua cabang, riwayat transfer + nilai barang. Kas tetap (`js/transfer.js`).

### Fase 42: Multi-cabang + paket Max (selesai)
- Paket Max di atas Pro (fitur bisa diatur gratis/pro/max, harga Max, admin aktifkan Max). Multi-cabang default Max: tabel `usaha`, tiap cabang data terpisah, pindah cabang, tambah cabang (salin menu), kirim menu ke cabang lain, ringkasan gabungan, tim per cabang. Perbaikan: ganti dokumen (pindah cabang / keluar tim) nggak lagi menimpa cloud dengan data kosong.

### Fase 41: Saldo pelanggan / titipan (selesai)
- Opsional (`posSetting.saldo`): isi saldo, simpan kembalian dari Kasir, metode bayar Saldo (kurang → sisa tunai/QRIS/transfer), tarik saldo, riwayat, saldo di kartu stempel. Kas kategori "Titipan saldo pelanggan" (bukan omzet), penjualan dicatat saat saldo dipakai. Data `saldoPelanggan`, kasir boleh menulis (migrasi `saldo_pelanggan`).

### Fase 40: Detail order pindah ke tabel sendiri (selesai)
- Order kasir tidak lagi di dokumen usaha (batas 2 MB) tapi di tabel `pos_orders`: `orders_pull` (per perubahan) / `orders_push` (cuma yang berubah), dokumen lewat `doc_get_v2`. Kompatibel app lama (`doc_get` / `doc_save`). Batal selalu menang. Migrasi `pos_orders` memindahkan order semua usaha.

### Fase 39: Pengingat push untuk tagihan & jadwal (selesai)
- Pengingat di Beranda dari fitur Fase 32–38 sekarang juga dikirim ke HP lewat `racikin-push` (`notif.ts`): pajak UMKM, utang supplier, kasbon pelanggan, gajian & THR (pagi), jadwal kerja besok (malam). Bisa dimatikan per jenis di `#/notif`; kasir/dapur dapat jadwalnya sendiri. Logika dihitung ulang di Edge Function (porting ringkas dari js/pajak.js, utang.js, kasbon.js, gaji.js, jadwal.js), tanpa migrasi.

### Fase 38: Jadwal kerja / shift (selesai)
- Keputusan: template shift default yang bisa diubah; telat & lembur ikut jadwal; pemilik + manajer boleh atur; kasir bisa lihat jadwalnya sendiri.
- Tab Jadwal (mingguan / bulanan, kuas, pola & gilir, salin), terhubung ke absen (telat, libur) & gaji (lembur), kirim WA, Beranda, `#/jadwal` untuk kasir. Ekspor jadwal seluruh karyawan ke Excel & PDF (permintaan pemilik, PR yang sama). Data `jadwal` terlihat oleh kasir (bukan bagian keuangan), tidak bisa ditulis kasir.

### Fase 37: Lembur, THR, rekap gaji, setelan gaji dikunci pemilik (selesai)
- Lembur dari jam absen (tarif tetap / rumus Depnaker PP 35/2021, maks 4 jam/hari), THR sesuai Permenaker 6/2016 + SE Menaker (H-7, proporsional, harian rata-rata), CSV rekap.
- Permintaan pemilik: konfigurasi gaji & lembur di tangan pemilik, dengan pilihan apakah manajer boleh ikut mengatur. Dikunci di app dan di server (`kunci_gaji` dipanggil `doc_save` untuk peran manajer). Migrasi `thr_kasir_hidden`, `kunci_gaji_manajer`.

### Fase 36: Gaji & kasbon karyawan (selesai)
- Skema harian / bulanan (opsional potong alpa & izin), uang makan, periode mingguan / bulanan, bonus manual, kasbon karyawan potong gaji, bayar → Kas (Gaji kotor + potong kasbon masuk), slip WA, batal, pengingat Beranda. Laba rugi: kasbon karyawan bukan biaya. Migrasi `gaji_kasir_hidden`.
- Lembur, THR & rekap gaji menyusul di Fase 37.

### Fase 35: Karyawan & absen, tahap 1 (selesai)
- Keputusan: absen dicatat pemilik/manajer + otomatis dari shift kasir (bukan karyawan absen sendiri), ditambah impor file mesin absen fingerprint (Excel/CSV/attlog). Posisi karyawan bebas diatur pemilik (bukan cuma kasir/manajer/dapur).
- `#/karyawan`: data karyawan (PIN mesin, akun kasir), absen harian, telat, rekap bulanan + CSV, pengingat Beranda. Migrasi `absen_kasir_hidden`.
- Gaji & kasbon karyawan menyusul di Fase 36.

### Fase 34: Utang ke supplier (selesai)
- Belanja tempo dari Belanja > Sudah belanja (wajib supplier + jatuh tempo): stok & harga update sekarang, Kas saat dibayar (cicil, kategori sesuai nota, proporsional). Tab Utang, lunasi semua, ubah tempo, pengingat Beranda (lewat / ≤ 3 hari), supplier yang masih punya utang tidak bisa dihapus.
- Laporan HPP "dari belanja" & arus kas mengikuti tanggal bayar. Data `utangSupplier` disembunyikan dari kasir (migrasi `utang_supplier_hidden`).

### Fase 33: Kasbon pelanggan (selesai)
- Keputusan: omzet kasbon dihitung saat order (akrual, rekap & laba rugi), Kas saat dilunasi; kasir boleh memberi & menerima pelunasan dengan batas per pelanggan; fitur Gratis; opsional (default nonaktif).
- Metode bayar Kasbon di Kasir (+ DP tunai), halaman `#/kasbon` (daftar, cicilan, tagih WA, batas khusus), pengingat Beranda > 14 hari, pelunasan tunai masuk laci shift, Kas pelunasan dihitung ulang setelah sinkron. Migrasi `kasbon_kasir` (kasir boleh menulis `kasbon`).
- Utang ke supplier menyusul di Fase 34.

### Fase 32: Laporan pajak sederhana, PPh Final UMKM 0,5% (selesai)
- Halaman `#/pajak` (modul di Bisnis, dua tahap usaha; fitur Gratis). Omzet per bulan diambil dari Kas (pemasukan Penjualan, Pre-order, Katering/pesanan: Kasir, impor & manual).
- Aturan (PP 55/2022 jo. PP 20/2026, dicek Nov 2026): tarif 0,5% dari omzet; orang pribadi bebas untuk Rp500 juta pertama per tahun (dihitung kumulatif, bulan yang melewati batas hanya kena selisihnya); PT perorangan & koperasi kena dari rupiah pertama; CV/firma/PT biasa diarahkan ke tarif umum; peringatan kalau omzet setahun lewat Rp4,8 miliar.
- Per bulan: omzet, bagian kena pajak, PPh, jatuh tempo (tgl 15 bulan berikutnya), status (bebas / belum / lewat tempo / lunas). Catat bayar (tanggal, nominal, NTPN), opsional sekalian jadi pengeluaran Kas kategori **Pajak** (id `pajak-YYYY-MM`, `ref: "pajak"`), bisa dibatalkan.
- Cara bayar lewat Coretax (kode billing KAP 411128 / KJS 420), salin rekap omzet setahun untuk SPT Tahunan, pengingat tagihan di Beranda (bukan untuk kasir). Data `pajak` disembunyikan dari kasir (migrasi `pajak_kasir_hidden`).
- Berikutnya (kalau perlu): ekspor bukti/rekap PDF, pengingat push tanggal 10, dukungan PPN/PB1 restoran daerah.

### Fase 31: Pengaturan paket dari dashboard admin (selesai)
- Menu admin **Paket** (`#/admin?tab=paket`): satu halaman untuk **tabel fitur Gratis / Pro** (tim, pesan meja, dapur, open bill, foto AI, impor penjualan; fitur inti selalu gratis), **kuota AI** per paket, **harga** bulanan & tahunan, **masa coba**, **akhir masa transisi**, dan **nomor WA upgrade**. Sekali simpan, konfirmasi menyebut fitur yang berubah.
- Server membaca konfigurasi ini (`platform_setting.fitur`, `ai_gratis`, `ai_pro`; `fitur_boleh`, `ai_limit`): kunci tim, pesan meja, AI foto & kuota AI ikut berubah tanpa rilis app. App merchant (`bolehFitur`, halaman Paket, Beranda) juga ikut. Migrasi `atur_paket` + `admin_set_paket`.

### Fase 30: Open bill tahap 2 (selesai)
- Bayar sebagian / split bill per orang (pilih item & jumlah), batal sebagian jumlah, pindah meja (otomatis gabung kalau meja tujuan punya bill), gabung bill. Tanpa perubahan server.

### Fase 29: Monetisasi tahap 1, paket Gratis & Pro (selesai)
Keputusan pemilik (20 Nov 2026):

| Hal | Keputusan |
|---|---|
| Harga Pro | **Rp49.000/bulan** atau **Rp490.000/tahun** (hemat ±2 bulan). Bisa diubah admin (Fase 31: halaman Paket & harga). |
| Masa coba | Pendaftar baru dapat **Pro 14 hari**, lalu otomatis Gratis (data tetap aman). |
| Masa transisi | Akun yang daftar sebelum fitur ini rilis dapat **Pro gratis sampai 20 Feb 2027**. |
| Fitur Pro | Tim > 1 orang (kasir/manajer/dapur), pesan meja QR, layar dapur, open bill, foto menu AI, impor penjualan lama, kuota AI **300/hari**. |
| Fitur Gratis | Kasir, Kas & laporan, resep/HPP/stok, promo & voucher, kartu stempel, WhatsApp, cek kesehatan, panduan izin, AI **20/hari**. |
| Cara bayar | Belum ada payment gateway: tombol upgrade membuka **chat WA admin** (pesan berisi email & nama usaha), admin mengaktifkan / memperpanjang Pro 1 bulan / 1 tahun dari dashboard. |
| Tanpa akun | Semua fitur bisa dicoba di HP itu (data lokal); yang butuh server tetap butuh akun Pro. |

- **Server yang menentukan** (`paket_info` / `paket_saya`): Pro berbayar (`langganan`) → masa transisi → masa coba → Gratis. Kunci di server: kuota AI per paket (`consume_ai_quota`), AI foto khusus Pro, undang & gabung tim, anggota tim kehilangan akses kalau Pro usaha habis (`team_role`), pesan meja nonaktif (`meja_dari_token`). Fitur yang datanya hanya di dokumen usaha (open bill, impor penjualan, layar dapur pemilik) dikunci di app; bill yang masih buka tetap bisa dibayar saat Pro habis.
- **Merchant**: halaman `#/paket` (status, perbandingan, harga, upgrade via WA), kartu paket di Akun, pengingat di Beranda (masa coba/transisi ≤ 7 hari, Pro bayar ≤ 5 hari, baru turun ke Gratis ≤ 14 hari), kotak "khusus Pro" di fitur yang terkunci, ajakan upgrade saat kuota AI harian habis.
- **Admin**: tag paket per merchant, kotak MRR / Pro berbayar (konversi) / masa coba & transisi / Gratis, panel paket di detail merchant (aktifkan / perpanjang 1 bulan / 1 tahun + catatan pembayaran, hentikan), setelan harga & nomor WA upgrade. Riwayat perubahan di `langganan_log`.
- Migrasi `monetisasi`: `platform_setting`, `langganan`, `langganan_log`, `owner_dari`, `paket_info`, `paket_pro`, `paket_saya`, `admin_paket`, `admin_setting`, `admin_set_setting`, `admin_set_langganan`.
- **Tahap berikutnya**: payment gateway (Midtrans/Xendit) untuk bayar langganan otomatis + QRIS asli di pesan meja, invoice/kuitansi, kode referral, paket per cabang.

### Fase 28: Open bill + pembayaran campuran (selesai)
- Bill terbuka per meja/pembeli dengan ronde (stok dipotong saat dikirim, Kas saat dilunasi), pesan meja "bayar di kasir" masuk bill meja, batal item/bill (pemilik/manajer + alasan), peringatan tutup shift, pembayaran sebagian tunai + QRIS/transfer. Migrasi `open_bill_kasir` (kasir boleh menulis `bills`).
- Tahap 2 (split bill, pindah & gabung, batal sebagian) selesai di Fase 30.

### Fase 27: Promo di server untuk pesan meja + kuota voucher per pelanggan (selesai)
- `cek_promo_meja` / `place_table_order` (7 argumen, versi lama 5 argumen tetap jalan) menghitung promo otomatis & voucher dari `promoAturan`; `table_orders` + `subtotal`, `promo`. Voucher bisa dibatasi per pelanggan (nomor WA, di-hash di server). Migrasi `promo_meja_server` + `promo_meja_rp`.

### Fase 26: Mode admin platform (selesai)
- Akun admin langsung masuk mode admin dengan menu sendiri: Ringkasan, Merchant, Pertumbuhan, Akun. Menu usaha disembunyikan & dialihkan, profil usaha tidak wajib, bisa pindah ke app usaha & balik.
- Desain ulang "pusat kontrol" (gelap, ikut mode terang): periode 7/30/90 hari, grafik omzet & order harian, tabel merchant dengan grafik mini, "Perlu disapa". Migrasi `admin_desain`: `admin_harian` + `seri14`/`order90` di `admin_merchants`.

### Di luar MVP (fase berikutnya)
Payment gateway sungguhan (langganan Pro otomatis + QRIS pesan meja), WhatsApp Business API resmi, stok / transfer bahan antar cabang.

## 6. Arsitektur MVP
- **Frontend**: PWA statis (HTML + CSS + JS modules, tanpa build) di root repo ini, di-host di GitHub Pages. Data disimpan di `localStorage` (offline-first).
- **AI**: Supabase Edge Function `racikin-ai` → Google Gemini API (Claude sebagai cadangan). Prompt & JSON schema tiap task disimpan **di server** (`supabase/functions/racikin-ai/tasks.ts`); klien cuma kirim `{task, profile, input}`. Output pakai *structured outputs* biar selalu JSON valid.
- **Mode Demo**: tanpa backend, app tetap jalan pakai generator template lokal (buat coba-coba & demo ke orang).

### Kontrak task AI
`analyze_idea`, `generate_rab`, `generate_brand`, `activation_plan`, `content_calendar`, `caption`, `parse_transactions`, `cashflow_insight`, `mentor_chat` — shape output didefinisikan di `tasks.ts` dan wajib sama dengan generator demo di `js/demo.js`.

## 7. Metrik Sukses (MVP)
- ≥ 70% user yang mulai onboarding menyelesaikan Profil Bisnis.
- ≥ 50% user menjalankan minimal 3 modul AI.
- User aktif mencatat kas ≥ 3 hari/minggu (north star: **kebiasaan nyatet**).
- ≥ 40% item konten terjadwal ditandai selesai.

## 8. Risiko & Catatan
- Biaya API AI → batasi per task (max tokens, effort) + kuota per user (fase 2 ✅).
- Endpoint AI publik bisa disalahgunakan → task whitelist di server + wajib login & rate limit per user (fase 2 ✅).
- Data di `localStorage` bisa hilang kalau browser dibersihkan → export/import + sync cloud untuk user yang login (fase 2 ✅).
- Sinkron per dokumen: kalau dua perangkat mengubah data saat offline, salah satu versi harus dipilih (belum merge per item).
- Email konfirmasi/reset butuh Custom SMTP untuk user umum (batas server email bawaan Supabase).
- Angka estimasi AI (harga, RAB) bukan nasihat keuangan → tampilkan disclaimer.
- Monetisasi: pembayaran Pro masih manual lewat WA (rawan telat diaktifkan) → payment gateway di tahap berikutnya; harga & masa transisi bisa diubah tanpa rilis app (`platform_setting`).
- Fitur Pro yang datanya hanya di dokumen usaha (open bill, impor penjualan) dikunci di app saja, belum di server.
