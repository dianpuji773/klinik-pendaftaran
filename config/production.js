// Tidak ada kredensial di file ini. Nilai rahasia diisi di server
// melalui variabel lingkungan (lihat .env.example).
export default {
  env: 'production',
  appName: 'Klinik Sehat',
  debug: false,
  logLevel: 'error',
  maxPasienPerHari: 100,
  apiBaseUrl: '__API_BASE_URL__', // diganti saat deploy
  seedData: false,
};
