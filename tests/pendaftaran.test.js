import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { tambahPasien, resetPasien } from '../src/pasien.js';
import {
  daftarkanPasien, batalkanPendaftaran, getPendaftaran, resetPendaftaran,
} from '../src/pendaftaran.js';
import { getConfig } from '../config/index.js';

const TGL = '2026-12-01';
const buatPasien = (i) => tambahPasien({ nama: `Pasien ${i}`, nik: `357800000000${1000 + i}` });

beforeEach(() => { resetPasien(); resetPendaftaran(); });

test('T-08 pasien tidak boleh mendaftar dua kali pada tanggal yang sama', () => {
  const p = buatPasien(1);
  daftarkanPasien({ pasienId: p.id, poli: 'Umum', tanggal: TGL });
  assert.throws(() => daftarkanPasien({ pasienId: p.id, poli: 'Gigi', tanggal: TGL }), /sudah terdaftar/);
});

test('T-09 pendaftaran yang dibatalkan tidak dihapus dan tidak bisa dibatalkan lagi', () => {
  const p = buatPasien(1);
  const reg = daftarkanPasien({ pasienId: p.id, poli: 'Umum', tanggal: TGL });
  batalkanPendaftaran(reg.id);
  assert.equal(getPendaftaran()[0].status, 'dibatalkan');
  assert.throws(() => batalkanPendaftaran(reg.id), /tidak aktif/);
});

test('T-10 pendaftaran ditolak jika melebihi kuota (konfigurasi testing)', () => {
  const kuota = getConfig('testing').maxPasienPerHari;
  for (let i = 1; i <= kuota; i++) {
    daftarkanPasien({ pasienId: buatPasien(i).id, poli: 'Umum', tanggal: TGL }, { kuota });
  }
  const extra = buatPasien(kuota + 1);
  assert.throws(
    () => daftarkanPasien({ pasienId: extra.id, poli: 'Umum', tanggal: TGL }, { kuota }),
    /Kuota/,
  );
});