# Changelog

## [1.0.0] - (22 Desember 2026)
### Ditambahkan
- Data pasien dengan validasi NIK.
- Pendaftaran pasien per poli dan pembatalan pendaftaran.
- Nomor antrean per hari dengan format `UM-001`.
- Konfigurasi Development, Testing, Production.
### Diperbaiki
- Nomor antrean ganda setelah pembatalan pendaftaran (lihat docs/TESTING.md, bug B-01).
### Penyelesaian konflik
- `formatNomor()` digabung: format 3 digit (branch A) + kode poli (branch B).
