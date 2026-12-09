const tbody = document.getElementById("tbody-barang");
const inputCari = document.getElementById("cari");
const pilihKategori = document.getElementById("filter-kategori");
const modal = document.getElementById("modal");
const form = document.getElementById("form-barang");
let kodeDiedit = null; // null = mode tambah

function tampilkan() {
  const kata = inputCari.value.toLowerCase();
  const kat = pilihKategori.value;

  const hasil = dataBarang.filter(function (b) {
    const cocokKata = b.nama.toLowerCase().includes(kata) || b.kode.toLowerCase().includes(kata);
    const cocokKat = kat === "" || b.kategori === kat;
    return cocokKata && cocokKat;
  });

  tbody.innerHTML = hasil.map(function (b) {
    const rendah = b.stok < b.min;
    return `
      <tr>
        <td>${b.kode}</td>
        <td>${b.nama}</td>
        <td>${b.kategori}</td>
        <td class="${rendah ? "rendah" : ""}">${b.stok.toLocaleString("id-ID")}${rendah ? " (rendah)" : ""}</td>
        <td>${b.satuan}</td>
        <td>
          <button class="btn-kecil" onclick="editBarang('${b.kode}')">Edit</button>
          <button class="btn-kecil btn-bahaya" onclick="hapusBarang('${b.kode}')">Hapus</button>
        </td>
      </tr>`;
  }).join("");

  if (hasil.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">Barang tidak ditemukan</td></tr>';
  }

  document.getElementById("info-jumlah").textContent =
    "Menampilkan " + hasil.length + " dari " + dataBarang.length + " barang";

  // ringkasan
  document.getElementById("sum-jenis").textContent = dataBarang.length;
  document.getElementById("sum-stok").textContent =
    dataBarang.reduce(function (t, b) { return t + b.stok; }, 0).toLocaleString("id-ID");
  document.getElementById("sum-rendah").textContent =
    dataBarang.filter(function (b) { return b.stok < b.min; }).length;
}

function bukaModal() {
  modal.classList.add("buka");
}
function tutupModal() {
  modal.classList.remove("buka");
  form.reset();
  kodeDiedit = null;
}

document.getElementById("btn-tambah").addEventListener("click", function () {
  document.getElementById("judul-modal").textContent = "Tambah barang";
  document.getElementById("f-kode").disabled = false;
  bukaModal();
});
document.getElementById("btn-batal").addEventListener("click", tutupModal);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const barang = {
    kode: document.getElementById("f-kode").value.trim(),
    nama: document.getElementById("f-nama").value.trim(),
    kategori: document.getElementById("f-kategori").value,
    stok: Number(document.getElementById("f-stok").value),
    satuan: document.getElementById("f-satuan").value.trim(),
    min: Number(document.getElementById("f-min").value)
  };

  if (kodeDiedit) {
    const i = dataBarang.findIndex(function (b) { return b.kode === kodeDiedit; });
    dataBarang[i] = barang;
  } else {
    const sudahAda = dataBarang.some(function (b) { return b.kode === barang.kode; });
    if (sudahAda) { alert("Kode barang sudah dipakai!"); return; }
    dataBarang.push(barang);
  }

  simpanBarang();
  tutupModal();
  tampilkan();
});

function editBarang(kode) {
  const b = dataBarang.find(function (x) { return x.kode === kode; });
  kodeDiedit = kode;
  document.getElementById("judul-modal").textContent = "Edit barang";
  document.getElementById("f-kode").value = b.kode;
  document.getElementById("f-kode").disabled = true;
  document.getElementById("f-nama").value = b.nama;
  document.getElementById("f-kategori").value = b.kategori;
  document.getElementById("f-stok").value = b.stok;
  document.getElementById("f-satuan").value = b.satuan;
  document.getElementById("f-min").value = b.min;
  bukaModal();
}

function hapusBarang(kode) {
  if (confirm("Hapus barang " + kode + "?")) {
    dataBarang = dataBarang.filter(function (b) { return b.kode !== kode; });
    simpanBarang();
    tampilkan();
  }
}

inputCari.addEventListener("input", tampilkan);
pilihKategori.addEventListener("change", tampilkan);

tampilkan();