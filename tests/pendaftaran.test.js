import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { tambahPasien, resetPasien } from '../src/pasien.js';
import {
  daftarkanPasien, batalkanPendaftaran, getPendaftaran, resetPendaftaran,
} from '../src/pendaftaran.js';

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