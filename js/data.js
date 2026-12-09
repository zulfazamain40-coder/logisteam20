/* ===== Barang ===== */
const barangAwal = [];

let dataBarang = JSON.parse(localStorage.getItem("dataBarang")) || barangAwal;

function simpanBarang() {
  localStorage.setItem("dataBarang", JSON.stringify(dataBarang));
}


/* ===== Supplier ===== */
const supplierAwal = [];

let dataSupplier = JSON.parse(localStorage.getItem("dataSupplier")) || supplierAwal;

function simpanSupplier() {
  localStorage.setItem("dataSupplier", JSON.stringify(dataSupplier));
}

/* ===== Transaksi barang masuk ===== */
const masukAwal = [];

let dataMasuk = JSON.parse(localStorage.getItem("dataMasuk")) || masukAwal;

function simpanMasuk() {
  localStorage.setItem("dataMasuk", JSON.stringify(dataMasuk));
}

/* ===== Fungsi bantu ===== */
function tanggalHariIni() {
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const d = new Date();
  const hari = String(d.getDate()).padStart(2, "0");
  return hari + " " + bulan[d.getMonth()] + " " + d.getFullYear();
}

// bikin nomor berikutnya, contoh: nomorBerikut("BM", dataMasuk) -> "BM-0001"
function nomorBerikut(awalan, daftar) {
  let terbesar = 0;
  daftar.forEach(function (t) {
    const angka = parseInt(t.no.split("-")[1], 10);
    if (angka > terbesar) terbesar = angka;
  });
  return awalan + "-" + String(terbesar + 1).padStart(4, "0");
}


/* ===== Transaksi barang keluar ===== */
const keluarAwal = [];

let dataKeluar = JSON.parse(localStorage.getItem("dataKeluar")) || keluarAwal;

function simpanKeluar() {
  localStorage.setItem("dataKeluar", JSON.stringify(dataKeluar));
}



/* ===== Distribusi / pengiriman ===== */
const distribusiAwal = [];

let dataDistribusi = JSON.parse(localStorage.getItem("dataDistribusi")) || distribusiAwal;

function simpanDistribusi() {
  localStorage.setItem("dataDistribusi", JSON.stringify(dataDistribusi));
}