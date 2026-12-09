const form = document.getElementById("form-masuk");
const fNo = document.getElementById("f-no");
const fTanggal = document.getElementById("f-tanggal");
const fBarang = document.getElementById("f-barang");
const fJumlah = document.getElementById("f-jumlah");
const fSupplier = document.getElementById("f-supplier");
const fKet = document.getElementById("f-ket");
const tbody = document.getElementById("tbody-masuk");
const cari = document.getElementById("cari");
const notif = document.getElementById("notif");

function isiDropdown() {
  fBarang.innerHTML = '<option value="">Pilih barang</option>' +
    dataBarang.map(function (b) {
      return '<option value="' + b.kode + '">' + b.nama + " (stok " + b.stok + " " + b.satuan + ")</option>";
    }).join("");

  fSupplier.innerHTML = '<option value="">Pilih supplier</option>' +
    dataSupplier.map(function (s) {
      return "<option>" + s.perusahaan + "</option>";
    }).join("");
}

function siapkanForm() {
  fNo.value = nomorBerikut("BM", dataMasuk);
  fTanggal.value = tanggalHariIni();
}

function tampilkanRiwayat() {
  const kata = cari.value.toLowerCase();
  const hasil = dataMasuk.filter(function (t) {
    return t.no.toLowerCase().includes(kata) ||
           t.nama.toLowerCase().includes(kata) ||
           t.supplier.toLowerCase().includes(kata);
  });

  tbody.innerHTML = hasil.map(function (t) {
    return "<tr>" +
      "<td>" + t.no + "</td>" +
      "<td>" + t.tanggal + "</td>" +
      "<td>" + t.nama + "</td>" +
      "<td>" + t.jumlah + " " + t.satuan + "</td>" +
      "<td>" + t.supplier + "</td>" +
      "<td>" + (t.ket || "-") + "</td>" +
    "</tr>";
  }).join("");

  if (hasil.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">Transaksi tidak ditemukan</td></tr>';
  }

  document.getElementById("info-jumlah").textContent =
    "Menampilkan " + hasil.length + " dari " + dataMasuk.length + " transaksi";
}

function tampilNotif(pesan) {
  notif.textContent = pesan;
  notif.classList.add("tampil");
  setTimeout(function () { notif.classList.remove("tampil"); }, 3000);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const barang = dataBarang.find(function (b) { return b.kode === fBarang.value; });
  const jumlah = Number(fJumlah.value);

  if (!barang) { alert("Pilih barang dulu."); return; }
  if (!fSupplier.value) { alert("Pilih supplier dulu."); return; }
  if (jumlah <= 0) { alert("Jumlah harus lebih dari 0."); return; }

  // 1. tambah stok barang
  barang.stok += jumlah;
  simpanBarang();

  // 2. catat transaksi (yang terbaru di paling atas)
  dataMasuk.unshift({
    no: fNo.value,
    tanggal: fTanggal.value,
    kode: barang.kode,
    nama: barang.nama,
    jumlah: jumlah,
    satuan: barang.satuan,
    supplier: fSupplier.value,
    ket: fKet.value.trim()
  });
  simpanMasuk();

  // 3. segarkan tampilan
  tampilNotif("Tersimpan: stok " + barang.nama + " bertambah " + jumlah + " " + barang.satuan + ".");
  form.reset();
  isiDropdown();
  siapkanForm();
  tampilkanRiwayat();
});

document.getElementById("btn-reset").addEventListener("click", function () {
  form.reset();
  siapkanForm();
});

cari.addEventListener("input", tampilkanRiwayat);

isiDropdown();
siapkanForm();
tampilkanRiwayat();