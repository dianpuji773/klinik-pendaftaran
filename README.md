# Klinik Pendaftaran

Prototipe sistem pendaftaran pasien klinik. Fitur utama:

1. Data pasien: tambah pasien dengan validasi NIK.
2. Pendaftaran: daftarkan pasien ke poli pada tanggal tertentu, dan batalkan pendaftaran.
3. Nomor antrean: nomor urut per hari, tidak boleh ganda.

## Menjalankan

```bash
npm test     # jalankan pengujian (Node.js 18+)
npm start    # server statis di http://localhost:8080
```

Pilih lingkungan lewat alamat: ?env=development, ?env=testing, ?env=production