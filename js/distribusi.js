const tbody = document.getElementById("tbody-distribusi");
const cari = document.getElementById("cari");
const filterStatus = document.getElementById("filter-status");
const modal = document.getElementById("modal");
const form = document.getElementById("form-distribusi");
const fBarang = document.getElementById("f-barang");

// urutan status dan teks tombol untuk memajukannya
const urutan = ["Diproses", "Dikirim", "Selesai"];
const teksTombol = { Diproses: "Kirim", Dikirim: "Selesaikan" };

function tampilkan() {
  const kata = cari.value.toLowerCase();
  const st = filterStatus.value;

  const hasil = dataDistribusi.filter(function (d) {
    const cocokKata = d.no.toLowerCase().includes(kata) || d.nama.toLowerCase().includes(kata) ||
                      d.tujuan.toLowerCase().includes(kata);
    const cocokStatus = st === "" || d.status === st;
    return cocokKata && cocokStatus;
  });

  tbody.innerHTML = hasil.map(function (d) {
    const tombol = teksTombol[d.status]
      ? '<button class="btn-kecil" onclick="majukanStatus(\'' + d.no + '\')">' + teksTombol[d.status] + "</button>"
      : "";
    return "<tr>" +
      "<td>" + d.no + "</td>" +
      "<td>" + d.nama + "</td>" +
      "<td>" + d.jumlah + " " + d.satuan + "</td>" +
      "<td>" + d.tujuan + "</td>" +
      "<td>" + d.kurir + "</td>" +
      "<td>" + d.tanggal + "</td>" +
      '<td><span class="badge badge-' + d.status.toLowerCase() + '">' + d.status + "</span></td>" +
      "<td>" + tombol + "</td>" +
    "</tr>";
  }).join("");

  if (hasil.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center">Pengiriman tidak ditemukan</td></tr>';
  }

  // ringkasan
  function hitung(s) {
    return dataDistribusi.filter(function (d) { return d.status === s; }).length;
  }
  document.getElementById("sum-diproses").textContent = hitung("Diproses");
  document.getElementById("sum-dikirim").textContent = hitung("Dikirim");
  document.getElementById("sum-selesai").textContent = hitung("Selesai");

  document.getElementById("info-jumlah").textContent =
    "Menampilkan " + hasil.length + " dari " + dataDistribusi.length + " pengiriman";
}

function majukanStatus(no) {
  const d = dataDistribusi.find(function (x) { return x.no === no; });
  const i = urutan.indexOf(d.status);
  if (i < urutan.length - 1) {
    d.status = urutan[i + 1];
    simpanDistribusi();
    tampilkan();
  }
}

/* ===== Modal pengiriman baru ===== */
function isiDropdown() {
  fBarang.innerHTML = '<option value="">Pilih barang</option>' +
    dataBarang.map(function (b) {
      return '<option value="' + b.kode + '">' + b.nama + " (" + b.satuan + ")</option>";
    }).join("");
}

function tutupModal() {
  modal.classList.remove("buka");
  form.reset();
}

document.getElementById("btn-tambah").addEventListener("click", function () {
  isiDropdown();
  document.getElementById("f-no").value = nomorBerikut("KRM", dataDistribusi);
  modal.classList.add("buka");
});
document.getElementById("btn-batal").addEventListener("click", tutupModal);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const barang = dataBarang.find(function (b) { return b.kode === fBarang.value; });
  if (!barang) { alert("Pilih barang dulu."); return; }

  dataDistribusi.unshift({
    no: document.getElementById("f-no").value,
    nama: barang.nama,
    jumlah: Number(document.getElementById("f-jumlah").value),
    satuan: barang.satuan,
    tujuan: document.getElementById("f-tujuan").value.trim(),
    kurir: document.getElementById("f-kurir").value.trim(),
    tanggal: tanggalHariIni(),
    status: "Diproses"
  });

  simpanDistribusi();
  tutupModal();
  tampilkan();
});

cari.addEventListener("input", tampilkan);
filterStatus.addEventListener("change", tampilkan);

tampilkan();