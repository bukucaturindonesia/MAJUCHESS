# MAJU CHESS - Makassar Junior Chess Club

Website profil klub dan sistem ranking internal atlet junior MAJU CHESS. Website ini dibuat dengan HTML, CSS, JavaScript murni, `players.json`, `matches.json`, dan `localStorage`, sehingga bisa dihosting gratis menggunakan GitHub Pages tanpa backend.

Rating MAJU CHESS adalah rating internal klub. Sistem ini terinspirasi dari konsep FIDE/Elo, tetapi bukan rating resmi FIDE.

## Fitur Utama

- Profil klub MAJU CHESS
- Program latihan Pemula, Menengah, dan Prestasi
- Ranking atlet junior otomatis berdasarkan rating tertinggi
- Pencarian nama pemain dan filter kategori
- Profil atlet lengkap dengan statistik dan riwayat game
- Tabel game yang dimainkan
- Simulasi rating internal
- Admin panel sederhana dengan password `maju2026`
- Tambah, edit, dan hapus pemain
- Input hasil pertandingan dengan perhitungan rating otomatis
- Export `players.json`, `matches.json`, dan backup lengkap
- Import backup JSON
- Reset ke data awal dari JSON
- Desain responsive untuk HP dan laptop

## Cara Menjalankan di Komputer

1. Simpan semua file dalam satu folder:
   - `index.html`
   - `style.css`
   - `script.js`
   - `players.json`
   - `matches.json`
   - `README.md`
2. Jalankan folder dengan server lokal sederhana.
3. Buka `index.html` melalui server lokal tersebut di browser.

Jika dibuka langsung dengan klik dua kali, beberapa browser dapat membatasi pembacaan file JSON. Saat diunggah ke GitHub Pages, data JSON akan terbaca normal.

## Cara Edit Data Pemain

1. Buka website.
2. Masuk ke bagian Admin.
3. Masukkan password `maju2026`.
4. Gunakan tabel admin.
5. Klik tombol Edit pada pemain yang ingin diubah.
6. Ubah nama, umur, sekolah, kategori, rating, atau rating tertinggi.
7. Klik Simpan Perubahan.

Perubahan akan tersimpan di `localStorage` browser yang digunakan.

## Cara Input Hasil Pertandingan

1. Masuk ke Admin Panel.
2. Isi tanggal pertandingan.
3. Pilih pemain putih dan pemain hitam.
4. Pilih hasil:
   - `1-0`
   - `0-1`
   - `1/2-1/2`
5. Isi keterangan pertandingan.
6. Klik Simpan Pertandingan.

Website akan menghitung perubahan rating otomatis, memperbarui statistik pemain, dan merender ranking terbaru.

## Cara Export Data

Di Admin Panel tersedia tombol:

- Export `players.json`
- Export `matches.json`
- Export Backup Lengkap

Gunakan export setelah selesai mengubah data agar data terbaru bisa disimpan dan diunggah ulang ke GitHub.

## Cara Upload Ulang Data ke GitHub

1. Export `players.json` dan `matches.json` dari Admin Panel.
2. Buka repository GitHub website MAJU CHESS.
3. Upload file `players.json` dan `matches.json` terbaru.
4. Jika GitHub meminta konfirmasi overwrite, lanjutkan karena file lama memang akan diganti.
5. Commit perubahan.
6. Tunggu GitHub Pages memperbarui website.

## Cara Mengaktifkan GitHub Pages

1. Buat repository baru di GitHub.
2. Upload semua file website ke repository.
3. Masuk ke menu Settings.
4. Pilih Pages.
5. Pada Source, pilih Deploy from a branch.
6. Pada Branch, pilih `main`.
7. Pada Folder, pilih `/root`.
8. Klik Save.
9. Tunggu link website muncul.
10. Buka link tersebut untuk melihat website MAJU CHESS.

## Catatan Rating

Rating yang ditampilkan di website ini hanya digunakan untuk memantau perkembangan atlet junior di lingkungan MAJU CHESS. Rating ini bukan rating resmi FIDE dan tidak terhubung dengan database federasi apa pun.
