# Dokumentasi Pengujian

Jalankan: `npm test`

| ID | Skenario | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|
| T-06 / T-11 | Nomor antrean tidak ganda setelah pembatalan | Daftar 2 pasien, batalkan #1, daftarkan pasien ke-3 | Nomor 3, semua nomor aktif unik | Awalnya nomor 2 (ganda), setelah perbaikan nomor 3 | Gagal lalu Lulus |
| T-08 | Pasien daftar dua kali pada hari yang sama | Daftarkan pasien yang sama dua kali pada tanggal sama | Ditolak dengan pesan "Pasien sudah terdaftar pada tanggal tersebut" | Ditolak dengan pesan "Pasien sudah terdaftar pada tanggal tersebut" | Lulus |
| T-10 | Batas kuota harian | Daftarkan sampai kuota testing (3), lalu tambah satu | Ditolak dengan pesan "Kuota pendaftaran pada tanggal tersebut sudah penuh" | Ditolak dengan pesan "Kuota pendaftaran pada tanggal tersebut sudah penuh" | Lulus |

## Bug yang ditemukan
**B-01** Nomor antrean ganda setelah pembatalan.
- Penyebab: nomor baru dihitung dari jumlah pendaftaran aktif (`aktif.length + 1`).
- Perbaikan: nomor baru = nomor terbesar pada tanggal itu + 1.
- Commit perbaikan: 30f5c3a