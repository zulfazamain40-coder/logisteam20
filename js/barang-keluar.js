const form = document.getElementById("form-keluar");
const fNo = document.getElementById("f-no");
const fTanggal = document.getElementById("f-tanggal");
const fBarang = document.getElementById("f-barang");
const fJumlah = document.getElementById("f-jumlah");
const fTujuan = document.getElementById("f-tujuan");
const fKet = document.getElementById("f-ket");
const tbody = document.getElementById("tbody-keluar");
const cari = document.getElementById("cari");
const notif = document.getElementById("notif");
const infoStok = document.getElementById("info-stok");

function isiDropdown() {
  fBarang.innerHTML = '<option value="">Pilih barang</option>' +
    dataBarang.map(function (b) {
      return '<option value="' + b.kode + '">' + b.nama + " (stok " + b.stok + " " + b.satuan + ")</option>";
    }).join("");
}

function siapkanForm() {
  fNo.value = nomorBerikut("BK", dataKeluar);
  fTanggal.value = tanggalHariIni();
  infoStok.textContent = "";
}

function tampilkanRiwayat() {
  const kata = cari.value.toLowerCase();
  const hasil = dataKeluar.filter(function (t) {
    return t.no.toLowerCase().includes(kata) ||
           t.nama.toLowerCase().includes(kata) ||
           t.tujuan.toLowerCase().includes(kata);
  });

  tbody.innerHTML = hasil.map(function (t) {
    return "<tr>" +
      "<td>" + t.no + "</td>" +
      "<td>" + t.tanggal + "</td>" +
      "<td>" + t.nama + "</td>" +
      "<td>" + t.jumlah + " " + t.satuan + "</td>" +
      "<td>" + t.tujuan + "</td>" +
      "<td>" + (t.ket || "-") + "</td>" +
    "</tr>";
  }).join("");

  if (hasil.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">Transaksi tidak ditemukan</td></tr>';
  }

  document.getElementById("info-jumlah").textContent =
    "Menampilkan " + hasil.length + " dari " + dataKeluar.length + " transaksi";
}

function tampilNotif(pesan) {
  notif.textContent = pesan;
  notif.classList.add("tampil");
  setTimeout(function () { notif.classList.remove("tampil"); }, 3500);
}

// tampilkan sisa stok begitu barang dipilih
fBarang.addEventListener("change", function () {
  const b = dataBarang.find(function (x) { return x.kode === fBarang.value; });
  if (b) {
    fJumlah.max = b.stok;
    infoStok.textContent = "Stok tersedia: " + b.stok + " " + b.satuan;
  } else {
    infoStok.textContent = "";
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const barang = dataBarang.find(function (b) { return b.kode === fBarang.value; });
  const jumlah = Number(fJumlah.value);

  if (!barang) { alert("Pilih barang dulu."); return; }
  if (jumlah <= 0) { alert("Jumlah harus lebih dari 0."); return; }

  // cek stok cukup atau tidak
  if (jumlah > barang.stok) {
    alert("Stok tidak cukup! Stok " + barang.nama + " hanya " + barang.stok + " " + barang.satuan + ".");
    return;
  }

  // 1. kurangi stok
  barang.stok -= jumlah;
  simpanBarang();

  // 2. catat transaksi
  dataKeluar.unshift({
    no: fNo.value,
    tanggal: fTanggal.value,
    kode: barang.kode,
    nama: barang.nama,
    jumlah: jumlah,
    satuan: barang.satuan,
    tujuan: fTujuan.value.trim(),
    ket: fKet.value.trim()
  });
  simpanKeluar();

  // 3. peringatan kalau stok jadi di bawah minimum
  let pesan = "Tersimpan: stok " + barang.nama + " berkurang " + jumlah + " " + barang.satuan + ".";
  if (barang.stok < barang.min) {
    pesan += " Perhatian: stok sekarang di bawah minimum (" + barang.min + ").";
  }
  tampilNotif(pesan);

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