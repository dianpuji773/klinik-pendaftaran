// Versi awal: nomor dihitung dari jumlah pendaftaran aktif pada tanggal itu.
export function buatNomorAntrean(daftar, tanggal) {
  const aktif = daftar.filter((r) => r.tanggal === tanggal && r.status === 'aktif');
  return aktif.length + 1;
}

export function formatNomor(urut, poli = 'Umum') {
  return poli.slice(0, 2).toUpperCase() + '-' + String(urut).padStart(3, '0');
}
}