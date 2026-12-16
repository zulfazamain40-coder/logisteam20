# 📦 LOGISTEAM20 — Sistem Manajemen Gudang & Distribusi Barang

**LOGISTEAM20** adalah aplikasi web berbasis *frontend* untuk mengelola operasional pergudangan dan pemantauan distribusi barang. Proyek ini dirancang dan dibangun oleh **Kelompok 20** sebagai tugas Ujian Akhir Semester (UAS) mata kuliah **Desain UI/UX** dan **Pemrograman Web**.

---

## ✨ Fitur Utama

- **Landing Page & Panduan Sistem (`index.html`)**
  - *Hero section* dengan *carousel* teks otomatis dan *slider* dokumentasi tim.
  - Pop-up **Panduan Penggunaan Sistem** untuk membantu pengguna memahami alur aplikasi sebelum masuk.
- **Simulasi Autentikasi (`login.html`)**
  - Halaman masuk (*login*) petugas/administrator gudang dilengkapi validasi *form* dan modal bantuan akun.
- **Dashboard Ringkasan (`pages/dashboard.html`)**
  - Menampilkan 4 kartu metrik utama (Total Jenis Barang, Total Unit Stok, Barang Masuk 7 Hari Terakhir, dan Barang Keluar 7 Hari Terakhir).
  - Grafik perbandingan aktivitas barang masuk & keluar, daftar peringatan stok hampir habis (*Perlu Restock*), serta tabel 5 aktivitas transaksi terbaru.
- **Manajemen Data Master (`data-barang.html` & `data-supplier.html`)**
  - Pengelolaan data barang dan data pemasok (*CRUD*: Tambah, Lihat, Ubah, Hapus) lengkap dengan fitur pencarian *real-time* dan filter kategori.
- **Transaksi Barang Masuk & Keluar (`barang-masuk.html` & `barang-keluar.html`)**
  - Penomoran transaksi dan pengisian tanggal otomatis berbasis JavaScript.
  - Kalkulasi stok otomatis (menambah stok saat barang masuk dan memvalidasi ketersediaan stok sebelum barang keluar diproses).
- **Pemantauan Distribusi Barang (`pages/distribusi.html`)**
  - Pelacakan status pengiriman secara bertahap (**Diproses**, **Dikirim**, **Selesai**) beserta pembuatan jadwal pengiriman baru.

---

## 🛠️ Teknologi & Referensi UI

- **Desain UI/UX:** Figma (Wireframe & Prototipe Antarmuka)
- **Struktur & Styling:** HTML5, CSS3 Modular (`style.css`, `landing.css`, `dashboard.css`)
- **Logika & Interaktivitas:** Vanilla JavaScript (DOM Manipulation, Event Handling, Array Filtering, IntersectionObserver)
- **Komponen Referensi UI:** [Flowbite v2.5.2](https://flowbite.com/) (via CDN) untuk komponen **Modal**, **Dropdowns**, **Breadcrumb**, **Alerts**, **Badge**, dan **Tooltips**.

---

## 📁 Struktur Direktori

```text
logisteam20/
├── assets/
│   ├── icons/              # Ikon layanan dan aset visual pendukung
│   └── images/             # Dokumentasi kegiatan & foto anggota tim
├── css/
│   ├── dashboard.css       # Styling khusus tata letak sidebar & halaman dashboard
│   ├── landing.css         # Styling khusus landing page & halaman login
│   └── style.css           # Styling global (tipografi, tombol, kartu, tabel, modal)
├── js/
│   ├── barang-keluar.js    # Logika transaksi & validasi stok keluar
│   ├── barang-masuk.js     # Logika transaksi & penambahan stok masuk
│   ├── dashboard.js        # Kalkulasi ringkasan statistik & grafik dashboard
│   ├── data-barang.js      # Logika CRUD & filter data barang
│   ├── data-supplier.js    # Logika CRUD data pemasok
│   ├── data.js             # Penyimpanan & pengelolaan data awal (state)
│   ├── distribusi.js       # Logika pelacakan & pembaruan status pengiriman
│   └── main.js             # Logika login, carousel hero, slider tim, & animasi scroll
├── pages/
│   ├── barang-keluar.html
│   ├── barang-masuk.html
│   ├── dashboard.html
│   ├── data-barang.html
│   ├── data-supplier.html
│   └── distribusi.html
├── index.html              # Halaman utama (Landing Page)
├── login.html              # Halaman masuk sistem
└── README.md               # Dokumentasi proyek
