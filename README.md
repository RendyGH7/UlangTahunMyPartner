# 🎂 Website Ulang Tahun Interaktif - My Bububbb

Website ulang tahun yang dibangun khusus dengan React JS dan Tailwind CSS, penuh dengan animasi dan fitur interaktif untuk merayakan hari spesial pasanganmu.

## 🚀 Fitur Utama
- **Interactive Splash Screen:** Animasi pembuka yang romantis.
- **Masonry Photo Gallery:** Galeri foto yang responsif dengan efek lightbox.
- **Rich Text Editor:** Tulis ucapan panjang dengan kustomisasi font dan preview.
- **Interactive Timeline:** Cerita perjalanan hubungan dengan efek parallax GSAP.
- **Mini Games:** Quiz seru tentang hubungan dengan sistem skor.
- **Virtual Birthday Cake:** Tiup lilin menggunakan mikrofon!
- **Music Player:** Playlist lagu romantis yang menemani saat browsing.
- **Interactive Effects:** Floating hearts, balloons yang bisa dipop, dan confetti.
- **Dark Mode Support:** Animasi transisi smooth antara mode terang dan gelap.
- **PWA Ready:** Bisa diinstal di HP seperti aplikasi native.

## 🛠️ Setup & Instalasi

### Prasyarat
- Node.js (v18 ke atas)
- npm atau yarn

### Langkah-langkah
1. **Clone/Download Source Code**
2. **Instal Dependensi**
   ```bash
   npm install
   ```
3. **Jalankan Mode Development**
   ```bash
   npm run dev
   ```
4. **Build untuk Produksi**
   ```bash
   npm run build
   ```

## 🌐 Deployment Panduan
Rekomendasi menggunakan **Vercel** atau **Netlify** (Gratis & Mudah):
1. Hubungkan repository GitHub kamu ke Vercel/Netlify.
2. Atur *Build Command*: `npm run build`
3. Atur *Output Directory*: `dist`
4. Klik Deploy!

## 📸 Cara Mengupdate Konten

### 1. Mengganti Foto Galeri
Buka file `src/components/Gallery.jsx`. Cari array `photos` dan ganti URL `src` dengan link foto kamu sendiri atau import file lokal.
```javascript
const photos = [
  { src: "link-foto-kamu.jpg", width: 800, height: 600, title: "Judul", description: "Deskripsi" },
  // ...
];
```

### 2. Mengedit Timeline
Buka file `src/components/Timeline.jsx`. Edit array `events` untuk menyesuaikan momen penting kalian.

### 3. Mengganti Musik
Buka file `src/components/MusicPlayer.jsx`. Update array `playlist` dengan URL file MP3 lagu favorit kalian.

## 💾 Sistem Backup
Di bagian **Wish Section**, terdapat tombol:
- 📥 **Download (Icon Panah Bawah):** Untuk menyimpan teks ucapan yang sudah kamu buat ke dalam file HTML.
- 📤 **Upload (Icon Panah Atas):** Untuk memulihkan teks ucapan dari file backup yang sudah disimpan.

## 🛠️ Panduan Maintenance
- **Update Dependencies:** Jalankan `npm update` secara berkala.
- **Performance:** Gunakan gambar yang sudah dikompres (rekomendasi format WebP) untuk menjaga loading tetap cepat.
- **PWA Assets:** Ganti file icon di folder `public` (pwa-192x192.png, pwa-512x512.png) dengan foto pasanganmu agar icon aplikasi lebih personal.

---
Dibuat dengan ❤️ untuk hari yang spesial.
