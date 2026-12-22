// Versi perbaikan: nomor = nomor tertinggi pada tanggal itu + 1.
// Pendaftaran yang dibatalkan ikut dihitung, supaya nomor lama tidak dipakai ulang.
export function buatNomorAntrean(daftar, tanggal) {
  const hariIni = daftar.filter((r) => r.tanggal === tanggal);
  const tertinggi = hariIni.reduce((maks, r) => Math.max(maks, r.nomorAntrean), 0);
  return tertinggi + 1;
}

export function formatNomor(urut, poli = 'Umum') {
  return poli.slice(0, 2).toUpperCase() + '-' + String(urut).padStart(3, '0');
}