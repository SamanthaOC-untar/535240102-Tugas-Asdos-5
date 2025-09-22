// =====================================================================
// ============================ NAV & UTILS =============================
// =====================================================================

// Ambil elemen penting
const header      = document.getElementById('header');        // Header lengket
const nav         = document.getElementById('nav');           // Navigasi utama
const menuToggle  = document.getElementById('menu-toggle');   // Tombol menu (mobile)
const toTopBtn    = document.getElementById('to-top');        // Tombol kembali ke atas
const yearOut     = document.getElementById('year');          // Output tahun di footer

// Set tahun saat ini
yearOut.textContent = new Date().getFullYear(); // Tampilkan tahun saat ini di footer

// Toggle menu mobile
menuToggle.addEventListener('click', () => { // Saat tombol menu di-klik
  const shown = nav.classList.toggle('show'); // Toggle kelas 'show' pada nav
  menuToggle.setAttribute('aria-expanded', shown ? 'true' : 'false'); // Update ARIA
}); // Akhir click toggle menu

// Tutup menu saat salah satu link diklik (mobile UX)
nav.addEventListener('click', (e) => {
  if (e.target.matches('a')) { // Jika elemen yang diklik adalah link
    nav.classList.remove('show'); // Sembunyikan menu
    menuToggle.setAttribute('aria-expanded', 'false'); // Perbarui ARIA
  }
}); // Akhir click pada nav


// =====================================================================
// =================== VIEWPORT HEIGHT & HEADER OFFSET ==================
// =====================================================================
function setViewportVars(){
  // 1vh workaround on mobile browsers (address bar dynamics)
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);

  // Simpan tinggi header agar section = 100vh - header
  document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
}
setViewportVars();
window.addEventListener('resize', setViewportVars);
window.addEventListener('orientationchange', setViewportVars);

// =====================================================================
// ======================== SCROLLSPY & TO-TOP ==========================
// =====================================================================

// Scrollspy sederhana: aktifkan link sesuai section terlihat
const sections = [...document.querySelectorAll('section.section')]; // Ambil semua section
const links    = [...nav.querySelectorAll('a')];                     // Ambil semua link nav

function setActiveLink() { // Fungsi untuk mengaktifkan link
  const scrollPos = window.scrollY + header.offsetHeight + 10; // Posisi scroll + offset header
  for (const sec of sections) { // Loop setiap section
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      const id = sec.getAttribute('id'); // Ambil id section
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`)); // Toggle active
    }
  }
} // Akhir fungsi setActiveLink

// Tampilkan tombol to-top saat scroll turun
function toggleToTop() { // Fungsi untuk menampilkan/menyembunyikan tombol ke atas
  if (window.scrollY > 500) { // Jika sudah melewati 500px
    toTopBtn.classList.add('show'); // Tampilkan
  } else {
    toTopBtn.classList.remove('show'); // Sembunyikan
  }
} // Akhir fungsi toggleToTop

// Event scroll global
window.addEventListener('scroll', () => {
  setActiveLink(); // Jalankan scrollspy
  toggleToTop();   // Kelola tombol ke atas
}); // Akhir event scroll

// Klik tombol ke atas
toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' })); // Smooth ke atas

// =====================================================================
// =========================== REVEAL ON SCROLL =========================
// =====================================================================
const revealEls = document.querySelectorAll('.reveal'); // Elemen yang akan dianimasikan
const io = new IntersectionObserver((entries) => { // Buat observer
  entries.forEach(entry => { // Untuk tiap elemen
    if (entry.isIntersecting) { // Jika terlihat
      entry.target.classList.add('in'); // Tambahkan kelas 'in'
      io.unobserve(entry.target); // Hentikan observasi
    }
  });
}, { threshold: 0.15 }); // 15% elemen terlihat

revealEls.forEach(el => io.observe(el)); // Mulai observasi semua elemen reveal

// Tambah CSS efek (di-inline untuk memudahkan)
const style = document.createElement('style'); // Buat elemen style
style.textContent = `
  .reveal { opacity: 0; transform: translateY(10px); transition: .4s ease; }
  .reveal.in { opacity: 1; transform: none; }
`; // Akhir deklarasi CSS animasi
document.head.append(style); // Sisipkan ke <head>

// =====================================================================
// =========================== TYPING EFFECT ============================
// =====================================================================
const typingTarget = document.querySelector('.typing-target'); // Span target teks
const typingWords  = ['Frontend Developer', 'UI Tinkerer', 'Web Enthusiast']; // Kata yang ditampilkan
let wordIdx = 0;   // Index kata saat ini
let charIdx = 0;   // Index karakter saat ini
let deleting = false; // Status menghapus

function tick() { // Fungsi satu frame efek mengetik
  const word = typingWords[wordIdx]; // Ambil kata aktif
  if (!deleting) { // Jika sedang mengetik
    typingTarget.textContent = word.slice(0, ++charIdx); // Tambahkan karakter
    if (charIdx === word.length) { // Jika selesai satu kata
      deleting = true; // Ubah ke mode hapus
      setTimeout(tick, 1200); // Jeda sebelum menghapus
      return; // Keluar lebih awal
    }
  } else { // Jika sedang menghapus
    typingTarget.textContent = word.slice(0, --charIdx); // Kurangi karakter
    if (charIdx === 0) { // Jika habis
      deleting = false; // Kembali mengetik
      wordIdx = (wordIdx + 1) % typingWords.length; // Pindah ke kata selanjutnya
    }
  }
  setTimeout(tick, deleting ? 50 : 90); // Jadwal frame berikutnya
} // Akhir fungsi tick

tick(); // Mulai efek mengetik

// =====================================================================
// =========================== CONTACT FORM =============================
// =====================================================================
const form = document.getElementById('contact-form');     // Form kontak
const statusEl = document.getElementById('form-status');  // Elemen status

function showError(id, msg) { // Utility tampilkan error
  const small = document.querySelector(`.error[data-for="${id}"]`); // Cari elemen error
  small.textContent = msg || ''; // Isi pesan
} // Akhir showError

function validateEmail(email) { // Validasi email sederhana
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
} // Akhir validateEmail

form.addEventListener('submit', (e) => { // Saat form disubmit
  e.preventDefault(); // Cegah submit default

  // Ambil nilai
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  // Reset error
  showError('name'); showError('email'); showError('message');
  statusEl.textContent = ''; // Kosongkan status

  // Validasi sederhana
  let ok = true;
  if (!name) { showError('name', 'Nama wajib diisi'); ok = false; }
  if (!email || !validateEmail(email)) { showError('email', 'Email tidak valid'); ok = false; }
  if (!message || message.length < 5) { showError('message', 'Pesan terlalu singkat'); ok = false; }

  if (!ok) return; // Jika gagal validasi, hentikan

  // Simulasi submit berhasil
  statusEl.textContent = 'Terima kasih! Pesan kamu sudah terkirim (simulasi).';
  form.reset(); // Reset form
}); // Akhir submit form
