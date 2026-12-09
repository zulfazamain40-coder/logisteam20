const formLogin = document.getElementById("form-login");

if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();
    window.location.href = "pages/dashboard.html";
  });
}





 /* ===== Carousel hero (landing page) ===== */
const indikator = document.getElementById("indikator");

if (indikator) {
  const slide = [
    {
      judul: "SISTEM MANAJEMEN GUDANG & DISTRIBUSI BARANG",
      ket: "Kelola stok, catat barang masuk dan keluar, serta pantau pengiriman ke setiap tujuan dalam satu sistem yang rapi dan mudah digunakan."
    },
    {
      judul: "PANTAU STOK SECARA REAL-TIME",
      ket: "Ketahui jumlah barang di gudang dan dapatkan peringatan sebelum stok habis."
    },
    {
      judul: "DISTRIBUSI LEBIH TERARAH",
      ket: "Lacak status pengiriman dari tahap diproses, dikirim, sampai diterima di tujuan."
    }
  ];

  const titik = indikator.querySelectorAll("button");
  const judul = document.getElementById("hero-judul");
  const ket = document.getElementById("hero-ket");
  let sekarang = 0;
  let timer;

  function tampilSlide(i) {
    sekarang = i;
    judul.textContent = slide[i].judul;
    ket.textContent = slide[i].ket;
    titik.forEach(function (t, n) {
      t.classList.toggle("aktif", n === i);
    });
  }

  function mulaiOtomatis() {
    clearInterval(timer);
    timer = setInterval(function () {
      tampilSlide((sekarang + 1) % slide.length);
    }, 4000);
  }

  titik.forEach(function (t, n) {
    t.addEventListener("click", function () {
      tampilSlide(n);
      mulaiOtomatis(); // reset timer setelah diklik
    });
  });

  mulaiOtomatis();
}




/* ===== Slider foto tim (landing page) ===== */
const slider = document.getElementById("slider");

if (slider) {
  const slides = slider.querySelectorAll(".slide");
  const wadahTitik = document.getElementById("slider-dots");
  let indeks = 0;
  let pewaktu;

  // bikin titik sesuai jumlah foto
  slides.forEach(function (s, i) {
    const t = document.createElement("button");
    t.setAttribute("aria-label", "Foto " + (i + 1));
    t.addEventListener("click", function () { pindah(i); mulai(); });
    wadahTitik.appendChild(t);
  });
  const titik = wadahTitik.querySelectorAll("button");

  function pindah(i) {
    indeks = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle("aktif", n === indeks); });
    titik.forEach(function (t, n) { t.classList.toggle("aktif", n === indeks); });
  }

  function mulai() {
    clearInterval(pewaktu);
    pewaktu = setInterval(function () { pindah(indeks + 1); }, 4500);
  }

  slider.querySelector(".prev").addEventListener("click", function () { pindah(indeks - 1); mulai(); });
  slider.querySelector(".next").addEventListener("click", function () { pindah(indeks + 1); mulai(); });

  // berhenti saat kursor di atas slider
  slider.addEventListener("mouseenter", function () { clearInterval(pewaktu); });
  slider.addEventListener("mouseleave", mulai);

  pindah(0);
  mulai();
}

/* ===== Animasi muncul saat di-scroll ===== */
const elemenMuncul = document.querySelectorAll(".slider, .judul-anggota, .anggota");

if (elemenMuncul.length > 0 && "IntersectionObserver" in window) {
  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (d) {
      if (d.isIntersecting) {
        d.target.classList.add("terlihat");
        pengamat.unobserve(d.target);
      }
    });
  }, { threshold: 0.15 });

  elemenMuncul.forEach(function (el, i) {
    el.classList.add("muncul");
    // kartu anggota muncul bergantian
    if (el.classList.contains("anggota")) {
      el.style.transitionDelay = (i % 3) * 0.12 + "s";
    }
    pengamat.observe(el);
  });
}