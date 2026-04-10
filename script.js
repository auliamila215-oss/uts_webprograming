/* =============================================
   script.js — Miuw's Kitchen
   ============================================= */


/* ============================================
   CPMK-5 | JAVASCRIPT DOM – Menu Dinamis
   Data disimpan dalam array of object (4 item)
   Pengguna bisa tambah & hapus tanpa reload
   ============================================= */

const menuData = [
  { emoji: "🍜", name: "Mie Miuw Spesial",  desc: "Kuah kaldu sapi gurih, chashu & telur", price: 45000 },
  { emoji: "🍱", name: "Bento Miuw Pink",    desc: "Ayam teriyaki, nasi & sup miso",        price: 55000 },
  { emoji: "🧁", name: "Cupcake Strawberry", desc: "Frosting buttercream stroberi",          price: 28000 },
  { emoji: "🥤", name: "Pink Lemonade",      desc: "Lemon segar + sirup raspberry",          price: 22000 },
];

/** Render ulang seluruh daftar menu dinamis ke DOM */
function renderDynamic() {
  const list = document.getElementById("dynamic-list");
  list.innerHTML = "";

  if (menuData.length === 0) {
    list.innerHTML = "<p style='color:var(--text-soft);text-align:center;width:100%;padding:1rem'>Belum ada item menu. Tambahkan di atas!</p>";
    return;
  }

  menuData.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "dyn-card";
    card.innerHTML = `
      <button class="del-btn" onclick="deleteItem(${i})" title="Hapus item">✕</button>
      <div class="dyn-emoji">${item.emoji}</div>
      <h4>${item.name}</h4>
      <p>${item.desc}</p>
      <div class="dyn-price">Rp ${item.price.toLocaleString("id-ID")}</div>
    `;
    list.appendChild(card);
  });
}

/** Tambah item baru ke array lalu re-render */
function addItem() {
  const emoji = document.getElementById("d-emoji").value.trim() || "🍽️";
  const name  = document.getElementById("d-name").value.trim();
  const desc  = document.getElementById("d-desc").value.trim();
  const price = parseInt(document.getElementById("d-price").value);

  // Validasi input tambah menu
  if (!name)                  { alert("Nama menu wajib diisi!"); return; }
  if (!desc)                  { alert("Deskripsi wajib diisi!"); return; }
  if (!price || price < 1000) { alert("Harga harus angka positif minimal Rp 1.000!"); return; }

  menuData.push({ emoji, name, desc, price });
  renderDynamic();

  // Reset form input
  document.getElementById("d-name").value  = "";
  document.getElementById("d-desc").value  = "";
  document.getElementById("d-price").value = "";
  document.getElementById("d-emoji").value = "🍕";
}

/** Hapus item berdasarkan index lalu re-render */
function deleteItem(index) {
  if (confirm(`Hapus "${menuData[index].name}"?`)) {
    menuData.splice(index, 1);
    renderDynamic();
  }
}

// Inisialisasi render saat halaman pertama kali dimuat
renderDynamic();


/* ============================================
   CPMK-4 | JAVASCRIPT – Validasi Form Registrasi
   - Field wajib tidak boleh kosong
   - Format email harus valid (regex)
   - Nomor telepon harus positif
   - Password minimal 6 karakter
   - Checkbox syarat harus dicentang
   ============================================= */

/**
 * Tampilkan atau hapus pesan error pada field tertentu.
 * @param {string} fieldId - ID elemen input
 * @param {string} errId   - ID elemen span error
 * @param {string} msg     - Pesan error (kosong = hapus error)
 * @returns {boolean}      - true jika ada error
 */
function setError(fieldId, errId, msg) {
  const el  = document.getElementById(fieldId);
  const err = document.getElementById(errId);
  if (el)  el.classList.toggle("error", !!msg);
  if (err) err.textContent = msg;
  return !!msg;
}

// Event submit form registrasi
document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let hasError = false;

  /* --- 1. Nama Lengkap – wajib diisi --- */
  const nama = document.getElementById("nama").value.trim();
  if (!nama) hasError |= setError("nama", "err-nama", "Nama lengkap wajib diisi.");
  else        setError("nama", "err-nama", "");

  /* --- 2. Nomor Telepon – wajib & harus positif --- */
  const telp = document.getElementById("telp").value.trim();
  if (!telp)               hasError |= setError("telp", "err-telp", "Nomor telepon wajib diisi.");
  else if (Number(telp) <= 0) hasError |= setError("telp", "err-telp", "Nomor telepon harus bernilai positif.");
  else                     setError("telp", "err-telp", "");

  /* --- 3. Email – wajib & format valid --- */
  const email    = document.getElementById("email").value.trim();
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email)                   hasError |= setError("email", "err-email", "Email wajib diisi.");
  else if (!emailReg.test(email)) hasError |= setError("email", "err-email", "Format email tidak valid. Contoh: nama@domain.com");
  else                           setError("email", "err-email", "");

  /* --- 4. Password – wajib & minimal 6 karakter --- */
  const pwd = document.getElementById("password").value;
  if (!pwd)            hasError |= setError("password", "err-password", "Password wajib diisi.");
  else if (pwd.length < 6) hasError |= setError("password", "err-password", "Password minimal 6 karakter.");
  else                 setError("password", "err-password", "");

  /* --- 5. Kota – wajib dipilih --- */
  const kota = document.getElementById("kota").value;
  if (!kota) hasError |= setError("kota", "err-kota", "Silakan pilih kota asal kamu.");
  else        setError("kota", "err-kota", "");

  /* --- 6. Checkbox syarat & ketentuan --- */
  const setuju = document.getElementById("setuju").checked;
  if (!setuju) {
    document.getElementById("err-setuju").textContent = "Kamu harus menyetujui syarat & ketentuan.";
    hasError = true;
  } else {
    document.getElementById("err-setuju").textContent = "";
  }

  /* --- Jika semua valid, tampilkan pesan sukses --- */
  if (!hasError) {
    const sukses = document.getElementById("reg-success");
    sukses.style.display = "block";
    this.reset();
    sukses.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => { sukses.style.display = "none"; }, 5000);
  }
});

// Real-time: hapus error saat pengguna mulai mengetik ulang
["nama", "telp", "email", "password"].forEach(id => {
  document.getElementById(id).addEventListener("input", () => {
    setError(id, "err-" + id, "");
  });
});
document.getElementById("kota").addEventListener("change", () => setError("kota", "err-kota", ""));
document.getElementById("setuju").addEventListener("change", () => {
  document.getElementById("err-setuju").textContent = "";
});