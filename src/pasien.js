const state = { data: [], nextId: 1 };

export function tambahPasien({ nama, nik, tglLahir = '' }) {
  if (!nama || !nama.trim()) throw new Error('Nama pasien wajib diisi');
  if (!/^\d{16}$/.test(nik ?? '')) throw new Error('NIK harus 16 digit angka');
  if (state.data.some((p) => p.nik === nik)) throw new Error('NIK sudah terdaftar');
  const pasien = { id: state.nextId++, nama: nama.trim(), nik, tglLahir };
  state.data.push(pasien);
  return pasien;
}

export function getPasien() {
  return state.data.map((p) => ({ ...p }));
}

export function cariPasien(id) {
  return state.data.find((p) => p.id === id) ?? null;
}

export function resetPasien() {
  state.data = [];
  state.nextId = 1;
}