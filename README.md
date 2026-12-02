# SurgSafe — Company & Product Profile Website

Website resmi company & product profile untuk **SurgSafe** ([https://surgsafe.id](https://surgsafe.id)), platform digitalisasi **WHO Surgical Safety Checklist** untuk meningkatkan keselamatan pasien di kamar operasi melalui verifikasi terstruktur (*Sign In*, *Time Out*, dan *Sign Out*).

Dibangun sebagai situs statis yang ringan, steril, dan presisi tanpa *build tools*, siap langsung di-deploy melalui **GitHub Pages** beserta halaman Kebijakan Privasi standar untuk kebutuhan publikasi **Google Play Store**.

---

## Tautan Penting

- **Website Utama:** [https://surgsafe.id](https://surgsafe.id)
- **Unduh SurgSafe v1.2 (Android APK):** [Google Drive — SurgSafe v1.2 APK](https://drive.google.com/file/d/1Jn3VhAeFJ45fW-ziZfav1GNGKAvA7SaV/view?usp=sharing)
- **Kebijakan Privasi (Google Play Store):** [https://surgsafe.id/privacy.html](https://surgsafe.id/privacy.html)
- **Kontak Resmi:** [surgsafe.id@gmail.com](mailto:surgsafe.id@gmail.com)

---

## Fitur Utama Website

1. **Sticky Glassmorphic Navbar & Mobile Drawer** — Navigasi responsif dengan *scroll spy* aktif dan akses cepat ke bagian utama halaman.
2. **Simulasi Interaktif Aplikasi SurgSafe** — Mockup aplikasi mobile di bagian Hero dengan simulasi **Speech-to-Text (input suara)**, **Auto-Save Real-Time**, toggle **Offline-First & Auto-Sync**, 5 peran aktif tim bedah, serta verifikasi interaktif 3 fase WHO (*Sign In*, *Time Out*, *Sign Out*).
3. **3 Fase Keselamatan Operasi (Staggered Cards)** — Penjelasan terstruktur tahapan *Sign In*, *Time Out*, dan *Sign Out* yang terhubung langsung ke simulasi interaktif.
4. **Showcase Fitur Lengkap Aplikasi** — Menyoroti 3 fitur unggulan (**Speech-to-Text**, **Auto-Save Real-Time**, **Offline-First**), **Kolaborasi 5 Peran Tim Bedah** (*Dokter Bedah/Operator*, *Asisten Bedah*, *Dokter & Penata Anestesi*, *Perawat Instrumen/Scrub*, *Perawat Sirkuler*), validasi fase kritis, *audit trail*, riwayat kasus & hitung instrumen, serta enkripsi data.
5. **Animasi Scroll Dua Arah** — AOS dikonfigurasi dengan `once: false` dan `mirror: true` sehingga animasi tampil ulang saat *scroll down* maupun *scroll up*.
6. **Halaman Kebijakan Privasi (`privacy.html`)** — Dokumen privasi lengkap untuk kepatuhan rilis aplikasi Android di Google Play Store, termasuk prosedur permintaan penghapusan akun & data (*Data Deletion*).

---

## Tech Stack

- **HTML5 Semantik** (SEO & aksesibilitas dasar)
- **Tailwind CSS** via CDN (`https://cdn.tailwindcss.com`)
- **Vanilla JavaScript** (tanpa ketergantungan Node.js / bundler)
- **AOS (Animate On Scroll)** via CDN dengan konfigurasi `once: false` & `mirror: true` (serta *IntersectionObserver fallback*)
- **Google Fonts:** *Plus Jakarta Sans* (Heading) & *Inter* (Body)

---

## Identitas Visual & Palet Warna

| Peran Warna | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- |
| **Primary Deep Navy** | `#0B2545` / `#0F2C4C` | Heading utama, teks primer, aksen perisai & footer |
| **Medical Teal** | `#168A84` / `#1D9A93` | Aksen keselamatan klinis, badge fase & highlight |
| **Vibrant Action Blue** | `#1A73E8` / `#2589F5` | Tombol CTA utama & indikator centang checklist |
| **Metallic Silver / Slate** | `#94A3B8` / `#CBD5E1` | Border tipis, divider & metadata sekunder |
| **Surface Background** | `#F8FAFC` / `#FFFFFF` | Latar belakang bersih berkontras tinggi |

---

## Struktur Direktori

```text
SurgSafe-profile/
├── CNAME                     # Custom domain GitHub Pages (surgsafe.id)
├── index.html                # Halaman utama landing page SurgSafe
├── privacy.html              # Halaman Kebijakan Privasi (Google Play Store)
├── README.md                 # Dokumentasi repositori
└── assets/
    ├── css/
    │   └── custom.css        # Custom scrollbar, glassmorphism & micro-interactions
    ├── js/
    │   └── main.js           # Navbar, mobile menu, AOS & simulator checklist interaktif
    └── logo-surgsafe.png     # (Opsional) Letakkan file logo resmi PNG di lokasi ini
```

> **Catatan Logo:** Jika file `assets/logo-surgsafe.png` belum tersedia, Navbar dan Footer akan otomatis menampilkan **SVG shield emblem SurgSafe** sebagai *fallback*. Setelah Anda menambahkan `assets/logo-surgsafe.png`, website akan langsung menggunakan file PNG tersebut secara otomatis.

---

## Pratinjau Lokal

Karena tidak membutuhkan proses *build*, Anda dapat langsung membuka `index.html` di browser atau menjalankan server lokal sederhana:

```powershell
# Opsi 1: Menggunakan Python
python -m http.server 8080

# Opsi 2: Menggunakan VS Code Live Server
# Klik kanan index.html -> "Open with Live Server"
```

Kemudian buka `http://localhost:8080` di browser.

---

## Deployment ke GitHub Pages

1. Push perubahan ke branch `main`:
   ```powershell
   git add .
   git commit -m "docs: update README"
   git push origin main
   ```
2. Buka **Settings → Pages** pada repositori GitHub.
3. Pada bagian **Build and deployment**, pilih:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
4. Pastikan file `CNAME` berisi `surgsafe.id` dan arahkan DNS domain `surgsafe.id` ke IP GitHub Pages:
   - `A Record`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME Record` (`www`): `<username>.github.io`
5. Centang **Enforce HTTPS** setelah sertifikat SSL aktif.

---

## Kontak & Lisensi

Untuk informasi implementasi, kolaborasi rumah sakit, atau dukungan teknis, hubungi kami melalui **[surgsafe.id@gmail.com](mailto:surgsafe.id@gmail.com)**.

&copy; 2026 **SurgSafe**. All rights reserved.
