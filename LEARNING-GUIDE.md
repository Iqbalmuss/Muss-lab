# Panduan Belajar & Edit Mandiri — Muss.lab

Website ini sengaja dibuat memakai **HTML, CSS, dan JavaScript murni** tanpa *framework* yang rumit, supaya kamu bisa langsung buka file `index.html` di browser dan latihan mengedit bagian kecilnya sendiri.

---

## 1. Struktur File

| File | Fungsi Utama | Kapan Kamu Buka File Ini? |
| :--- | :--- | :--- |
| `index.html` | Kerangka & teks halaman (Hero, Navigasi, Kontak) | Kalau mau ubah nama, bio, badge, atau link sosmed |
| `styles.css` | Tampilan visual (warna, blur kaca, jarak, ukuran font) | Kalau mau ubah warna aksen, kelengkungan sudut, atau efek blur |
| `script.js` | Data proyek & efek interaktif (cursor glow, 3D tilt, modal) | Kalau mau tambah/edit prestasi lomba & prototipe baru |

---

## 2. Eksperimen Kecil yang Bisa Kamu Coba Sendiri

### A. Mengubah Warna Aksen & Efek Kaca (`styles.css`)
Buka `styles.css` dan lihat bagian `:root` di paling atas:
- `--accent-blue` & `--accent-teal`: ubah kode warna hex-nya untuk mengganti tema aksen seluruh website.
- `--glass-blur`: nilai bawaan `22px`. Coba ubah ke `10px` (kaca lebih bening) atau `32px` (kaca lebih buram).
- `--cursor-glow-size`: nilai bawaan `460px`. Ubah untuk memperbesar/memperkecil cahaya di belakang kursor.

### B. Mengubah Kekuatan Efek Miring 3D (`index.html` & `script.js`)
Cari atribut `data-tilt-strength="14"` pada tombol di `index.html` (atau `card.dataset.tiltStrength = '7'` di `script.js`):
- Angka lebih besar (misal `20`) = tombol miring lebih tajam.
- Angka lebih kecil (misal `5`) = miring lebih halus.

### C. Menambah Kartu Lomba atau Prototipe Web Baru (`script.js`)
Buka `script.js`, lihat array `PROJECTS_DATA` di paling atas. Cukup salin satu blok `{ ... },` lalu ganti isinya:
- `category`: pilih `'competition'`, `'leadership'`, atau `'prototype'`
- `badgeTeal`: `true` untuk warna badge tosca, `false` untuk biru
- `linkUrl`: isi dengan URL GitHub atau link demo website prototipe kamu nanti (kalau kosong `''`, tombolnya otomatis jadi *Request Portfolio Deck*).

### D. Menguji Perubahan
1. Simpan file yang baru kamu edit (`Ctrl + S`).
2. Buka/refresh `index.html` di browser (`F5` atau `Ctrl + R`).
3. Tekan `F12` (*Inspect Element*) kapan pun kamu ingin melihat bagian CSS mana yang mengatur elemen tertentu.
