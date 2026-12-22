import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buatNomorAntrean, formatNomor } from '../src/antrean.js';
const T1 = '2026-12-01';
const T2 = '2026-12-02';
const r = (tanggal, nomorAntrean, status = 'aktif') => ({ tanggal, nomorAntrean, status });

test('T-04 nomor antrean urut dalam satu hari', () => {
  assert.equal(buatNomorAntrean([], T1), 1);
  assert.equal(buatNomorAntrean([r(T1, 1)], T1), 2);
  assert.equal(buatNomorAntrean([r(T1, 1), r(T1, 2)], T1), 3);
});

test('T-05 nomor antrean kembali ke 1 pada tanggal berbeda', () => {
  assert.equal(buatNomorAntrean([r(T1, 1), r(T1, 2)], T2), 1);
});
test('T-07 format kode antrean memuat kode poli dan nomor 3 digit', () => {
  assert.equal(formatNomor(1), 'UM-001');
  assert.equal(formatNomor(12, 'Gigi'), 'GI-012');
});

test('T-06 nomor antrean tidak ganda setelah pembatalan', () => {
  const daftar = [r(T1, 1, 'dibatalkan'), r(T1, 2)];
  assert.equal(buatNomorAntrean(daftar, T1), 3);
});