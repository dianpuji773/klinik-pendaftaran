# Dokumentasi Konfigurasi

| Parameter | Development | Testing | Production |
|---|---|---|---|
| appName | Klinik Sehat (DEV) | Klinik Sehat (TEST) | Klinik Sehat |
| debug | true | false | false |
| logLevel | debug | warn | error |
| maxPasienPerHari | 100 | 3 | 100 |
| apiBaseUrl | http://localhost:3000/api | http://localhost:3001/api | `__API_BASE_URL__` (diisi saat deploy) |
| seedData | false | true (data sintetis) | false |

## Aturan
- Tidak ada password, API key, atau kredensial asli di repository.
- Nilai rahasia produksi disimpan di `.env` pada server; contoh format ada di `.env.example`.
- `.env` dan `config/*.local.js` masuk `.gitignore`.

## Riwayat perubahan konfigurasi
| Tanggal | Perubahan | Alasan |
|21|Desember|2026|
| (isi tanggal commit Anda) | Menambah tiga file konfigurasi dan `getConfig()` | Memisahkan perilaku per lingkungan |
| (isi) | `maxPasienPerHari` testing = 3 | Memudahkan uji batas kuota |
