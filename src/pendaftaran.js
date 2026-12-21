import { cariPasien } from './pasien.js';
import { buatNomorAntrean, formatNomor } from './antrean.js';

const state = { data: [], nextId: 1 };

export function daftarkanPasien({ pasienId, poli, tanggal }, { kuota = Infinity } = {}) {
  if (!cariPasien(pasienId)) throw new Error('Pasien tidak ditemukan');
  if (!poli) throw new Error('Poli wajib dipilih');
  if (!tanggal) throw new Error('Tanggal wajib diisi');

  const aktifHariIni = state.data.filter((r) => r.tanggal === tanggal && r.status === 'aktif');
  if (aktifHariIni.some((r) => r.pasienId === pasienId)) {
    throw new Error('Pasien sudah terdaftar pada tanggal tersebut');
  }
  if (aktifHariIni.length >= kuota) {
    throw new Error('Kuota pendaftaran pada tanggal tersebut sudah penuh');
  }

  const nomorAntrean = buatNomorAntrean(state.data, tanggal);
  const pendaftaran = {
    id: state.nextId++,
    pasienId,
    poli,
    tanggal,
    nomorAntrean,
    kodeAntrean: formatNomor(nomorAntrean, poli),
    status: 'aktif',
  };
  state.data.push(pendaftaran);
  return { ...pendaftaran };
}

export function batalkanPendaftaran(id) {
  const r = state.data.find((x) => x.id === id);
  if (!r) throw new Error('Pendaftaran tidak ditemukan');
  if (r.status !== 'aktif') throw new Error('Pendaftaran sudah tidak aktif');
  r.status = 'dibatalkan';
  return { ...r };
}

export function getPendaftaran() {
  return state.data.map((r) => ({ ...r }));
}

export function resetPendaftaran() {
  state.data = [];
  state.nextId = 1;
}