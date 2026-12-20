import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { tambahPasien, getPasien, resetPasien } from '../src/pasien.js';

beforeEach(() => resetPasien());

test('T-01 pasien dengan data valid berhasil ditambahkan', () => {
  const p = tambahPasien({ nama: 'Siti Aminah', nik: '3578000000001001' });
  assert.equal(p.id, 1);
  assert.equal(getPasien().length, 1);
});

test('T-02 NIK selain 16 digit angka ditolak', () => {
  assert.throws(() => tambahPasien({ nama: 'Budi', nik: '12345' }), /16 digit/);
});

test('T-03 NIK yang sama tidak boleh didaftarkan dua kali', () => {
  tambahPasien({ nama: 'Siti', nik: '3578000000001001' });
  assert.throws(() => tambahPasien({ nama: 'Sita', nik: '3578000000001001' }), /sudah terdaftar/);
});