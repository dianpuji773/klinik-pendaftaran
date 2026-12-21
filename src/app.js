import { getConfig } from '../config/index.js';
import { tambahPasien, getPasien } from './pasien.js';
import { daftarkanPasien, batalkanPendaftaran, getPendaftaran } from './pendaftaran.js';

const params = new URLSearchParams(location.search);
const config = getConfig(params.get('env') ?? 'development');
const $ = (sel) => document.querySelector(sel);

function tampilkanPesan(teks, error = false) {
  const el = $('#pesan');
  el.textContent = teks;
  el.className = error ? 'error' : 'ok';
}

function sel(teks) {
  const td = document.createElement('td');
  td.textContent = teks;
  return td;
}

function baris(nilai, tbody) {
  const tr = document.createElement('tr');
  nilai.forEach((v) => tr.append(sel(v)));
  tbody.append(tr);
  return tr;
}

function render() {
  document.title = config.appName;
  $('#app-title').textContent = config.appName;
  $('#env-badge').textContent = config.env;

  const pasien = getPasien();
  const tbPasien = $('#tabel-pasien tbody');
  tbPasien.replaceChildren();
  pasien.forEach((p) => baris([p.id, p.nama, p.nik, p.tglLahir || '-'], tbPasien));

  const pilih = $('#pilih-pasien');
  pilih.replaceChildren(new Option('Pilih pasien', ''));
  pasien.forEach((p) => pilih.add(new Option(`${p.nama} (${p.nik})`, p.id)));

  const tbAntrean = $('#tabel-antrean tbody');
  tbAntrean.replaceChildren();
  getPendaftaran().forEach((r) => {
    const p = pasien.find((x) => x.id === r.pasienId);
    const tr = baris([r.tanggal, r.kodeAntrean, p ? p.nama : '-', r.poli, r.status], tbAntrean);
    const aksi = document.createElement('td');
    if (r.status === 'aktif') {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.textContent = 'Batalkan';
      tombol.addEventListener('click', () =>
        jalankan(() => batalkanPendaftaran(r.id), 'Pendaftaran dibatalkan'));
      aksi.append(tombol);
    }
    tr.append(aksi);
  });
}

function jalankan(aksi, pesanSukses) {
  try {
    aksi();
    tampilkanPesan(pesanSukses);
  } catch (e) {
    tampilkanPesan(e.message, true);
  }
  render();
}

$('#form-pasien').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  jalankan(() => {
    tambahPasien({ nama: f.nama.value, nik: f.nik.value, tglLahir: f.tglLahir.value });
    f.reset();
  }, 'Pasien ditambahkan');
});

$('#form-daftar').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  jalankan(
    () => daftarkanPasien(
      { pasienId: Number(f.pasienId.value), poli: f.poli.value, tanggal: f.tanggal.value },
      { kuota: config.maxPasienPerHari },
    ),
    'Pasien terdaftar dan mendapat nomor antrean',
  );
});

$('#form-daftar').tanggal.value = new Date().toISOString().slice(0, 10);
render();