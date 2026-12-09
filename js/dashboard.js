const namaBulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// ubah objek Date jadi teks "05 Des 2026" (format sama dengan data transaksi)
function formatTanggal(d) {
  return String(d.getDate()).padStart(2, "0") + " " + namaBulan[d.getMonth()] + " " + d.getFullYear();
}

// ubah teks "05 Des 2026" jadi objek Date (dipakai untuk mengurutkan)
function parseTanggal(teks) {
  const bagian = teks.split(" ");
  return new Date(Number(bagian[2]), namaBulan.indexOf(bagian[1]), Number(bagian[0]));
}

/* ===== 1. Tanggal di judul ===== */
const bulanPanjang = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const sekarang = new Date();
document.getElementById("tanggal-hari-ini").textContent =
  "Ringkasan persediaan dan aktivitas gudang • " +
  sekarang.getDate() + " " + bulanPanjang[sekarang.getMonth()] + " " + sekarang.getFullYear();

/* ===== 2. Siapkan 7 hari terakhir ===== */
const tujuhHari = [];
for (let i = 6; i >= 0; i--) {
  const d = new Date();
  d.setDate(d.getDate() - i);
  tujuhHari.push({
    kunci: formatTanggal(d),
    label: d.getDate() + " " + namaBulan[d.getMonth()],
    masuk: 0,
    keluar: 0
  });
}

dataMasuk.forEach(function (t) {
  const hari = tujuhHari.find(function (h) { return h.kunci === t.tanggal; });
  if (hari) hari.masuk += t.jumlah;
});
dataKeluar.forEach(function (t) {
  const hari = tujuhHari.find(function (h) { return h.kunci === t.tanggal; });
  if (hari) hari.keluar += t.jumlah;
});

/* ===== 3. Kartu statistik ===== */
const totalMasuk = tujuhHari.reduce(function (t, h) { return t + h.masuk; }, 0);
const totalKeluar = tujuhHari.reduce(function (t, h) { return t + h.keluar; }, 0);

document.getElementById("stat-barang").textContent = dataBarang.length;
document.getElementById("stat-stok").textContent =
  dataBarang.reduce(function (t, b) { return t + b.stok; }, 0).toLocaleString("id-ID");
document.getElementById("stat-masuk").textContent = totalMasuk.toLocaleString("id-ID");
document.getElementById("stat-keluar").textContent = totalKeluar.toLocaleString("id-ID");

/* ===== 4. Grafik batang ===== */
const nilaiTerbesar = Math.max(1, ...tujuhHari.map(function (h) { return Math.max(h.masuk, h.keluar); }));
const tinggiMaks = 120; // piksel

function tinggi(nilai) {
  return nilai === 0 ? 2 : Math.max(4, Math.round(nilai / nilaiTerbesar * tinggiMaks));
}

document.getElementById("grafik").innerHTML = tujuhHari.map(function (h) {
  return '<div class="grafik-hari">' +
    '<div class="batang">' +
      '<div class="warna-masuk" style="height:' + tinggi(h.masuk) + 'px" title="Masuk: ' + h.masuk + '"></div>' +
      '<div class="warna-keluar" style="height:' + tinggi(h.keluar) + 'px" title="Keluar: ' + h.keluar + '"></div>' +
    "</div>" +
    "<small>" + h.label + "</small>" +
  "</div>";
}).join("");

/* ===== 5. Stok hampir habis ===== */
const stokRendah = dataBarang
  .filter(function (b) { return b.stok < b.min; })
  .sort(function (a, b) { return (a.stok / a.min) - (b.stok / b.min); }); // paling kritis dulu

document.getElementById("sub-stok").textContent = stokRendah.length > 0
  ? stokRendah.length + " barang di bawah stok minimum"
  : "Semua stok masih aman";

document.getElementById("daftar-stok").innerHTML = stokRendah.length > 0
  ? stokRendah.slice(0, 5).map(function (b) {
      return "<li><span>" + b.nama + '</span><span class="rendah">' +
             b.stok + " / min. " + b.min + " " + b.satuan + "</span></li>";
    }).join("")
  : "<li>Tidak ada barang yang perlu diisi ulang.</li>";

/* ===== 6. Aktivitas terbaru (gabungan masuk + keluar) ===== */
const semua = [];
dataMasuk.forEach(function (t) {
  semua.push({ no: t.no, nama: t.nama, aktivitas: "Barang masuk", jumlah: "+ " + t.jumlah + " " + t.satuan, tanggal: t.tanggal });
});
dataKeluar.forEach(function (t) {
  semua.push({ no: t.no, nama: t.nama, aktivitas: "Barang keluar", jumlah: "− " + t.jumlah + " " + t.satuan, tanggal: t.tanggal });
});

semua.sort(function (a, b) {
  const selisih = parseTanggal(b.tanggal) - parseTanggal(a.tanggal);
  if (selisih !== 0) return selisih;
  // tanggal sama: nomor transaksi yang lebih besar dianggap lebih baru
  return parseInt(b.no.split("-")[1], 10) - parseInt(a.no.split("-")[1], 10);
});

document.getElementById("tbody-aktivitas").innerHTML = semua.slice(0, 5).map(function (t) {
  return "<tr>" +
    "<td>" + t.no + "</td>" +
    "<td>" + t.nama + "</td>" +
    "<td>" + t.aktivitas + "</td>" +
    "<td>" + t.jumlah + "</td>" +
    "<td>" + t.tanggal + "</td>" +
    "<td>Admin Gudang</td>" +
  "</tr>";
}).join("") || '<tr><td colspan="6" style="text-align:center">Belum ada transaksi</td></tr>';