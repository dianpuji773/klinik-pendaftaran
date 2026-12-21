export default {
  env: 'testing',
  appName: 'Klinik Sehat (TEST)',
  debug: false,
  logLevel: 'warn',
  maxPasienPerHari: 3, // kecil agar batas kuota mudah diuji
  apiBaseUrl: 'http://localhost:3001/api',
  seedData: true, // data pasien sintetis
};
