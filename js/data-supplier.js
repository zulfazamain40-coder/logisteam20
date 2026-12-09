const tbody = document.getElementById("tbody-supplier");
const inputCari = document.getElementById("cari");
const modal = document.getElementById("modal");
const form = document.getElementById("form-supplier");
let indexDiedit = null; // null = mode tambah

function tampilkan() {
  const kata = inputCari.value.toLowerCase();

  // simpan index asli supaya edit/hapus tetap tepat walau sedang difilter
  const hasil = [];
  dataSupplier.forEach(function (s, i) {
    const cocok = s.nama.toLowerCase().includes(kata) ||
                  s.perusahaan.toLowerCase().includes(kata);
    if (cocok) hasil.push({ s: s, i: i });
  });

  tbody.innerHTML = hasil.map(function (h) {
    return "<tr>" +
      "<td>" + h.s.nama + "</td>" +
      "<td>" + h.s.perusahaan + "</td>" +
      "<td>" + h.s.telp + "</td>" +
      "<td>" + h.s.alamat + "</td>" +
      "<td>" +
        '<button class="btn-kecil" onclick="editSupplier(' + h.i + ')">Edit</button> ' +
        '<button class="btn-kecil btn-bahaya" onclick="hapusSupplier(' + h.i + ')">Hapus</button>' +
      "</td>" +
    "</tr>";
  }).join("");

  if (hasil.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Supplier tidak ditemukan</td></tr>';
  }

  document.getElementById("jumlah-supplier").textContent =
    dataSupplier.length + " supplier terdaftar";
  document.getElementById("info-jumlah").textContent =
    "Menampilkan " + hasil.length + " dari " + dataSupplier.length + " supplier";
}

function bukaModal() { modal.classList.add("buka"); }
function tutupModal() {
  modal.classList.remove("buka");
  form.reset();
  indexDiedit = null;
}

document.getElementById("btn-tambah").addEventListener("click", function () {
  document.getElementById("judul-modal").textContent = "Tambah supplier";
  bukaModal();
});
document.getElementById("btn-batal").addEventListener("click", tutupModal);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const supplier = {
    nama: document.getElementById("f-nama").value.trim(),
    perusahaan: document.getElementById("f-perusahaan").value.trim(),
    telp: document.getElementById("f-telp").value.trim(),
    alamat: document.getElementById("f-alamat").value.trim()
  };

  // cegah nama perusahaan kembar (selain dirinya sendiri saat edit)
  const kembar = dataSupplier.some(function (s, i) {
    return s.perusahaan.toLowerCase() === supplier.perusahaan.toLowerCase() && i !== indexDiedit;
  });
  if (kembar) { alert("Perusahaan ini sudah terdaftar!"); return; }

  if (indexDiedit !== null) {
    dataSupplier[indexDiedit] = supplier;
  } else {
    dataSupplier.push(supplier);
  }

  simpanSupplier();
  tutupModal();
  tampilkan();
});

function editSupplier(i) {
  const s = dataSupplier[i];
  indexDiedit = i;
  document.getElementById("judul-modal").textContent = "Edit supplier";
  document.getElementById("f-nama").value = s.nama;
  document.getElementById("f-perusahaan").value = s.perusahaan;
  document.getElementById("f-telp").value = s.telp;
  document.getElementById("f-alamat").value = s.alamat;
  bukaModal();
}

function hapusSupplier(i) {
  if (confirm("Hapus supplier " + dataSupplier[i].perusahaan + "?")) {
    dataSupplier.splice(i, 1);
    simpanSupplier();
    tampilkan();
  }
}

inputCari.addEventListener("input", tampilkan);
tampilkan();