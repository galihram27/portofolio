# Portofolio Galih Ramadhan

Website portofolio pribadi single-page: React 19 + Vite + Tailwind CSS v4.
Statis sepenuhnya (tanpa backend/database), siap deploy ke Vercel.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil build ada di folder dist/
npm run preview  # pratinjau hasil build
```

## Cara mengedit konten

**Semua konten ada di satu file: [`src/data/portfolio.js`](src/data/portfolio.js).**
Tidak perlu menyentuh file komponen sama sekali.

| Yang ingin diubah                     | Bagian di `portfolio.js` |
| ------------------------------------- | ------------------------ |
| Nama, tagline, intro hero, foto, CV   | `profile`                |
| Email, HP, LinkedIn, GitHub, lokasi   | `contact`                |
| Paragraf & ringkasan pendidikan       | `about`                  |
| Daftar skill (3 kelompok)             | `skills`                 |
| Daftar project                        | `projects`               |
| Menu navbar                           | `navLinks`               |

Cari komentar `TODO:` di file tersebut, itu penanda data yang masih placeholder
(link GitHub/LinkedIn, nomor HP, tiga slot project kosong).

### Menambah / mengubah project

Tiap objek di array `projects` punya bentuk:

```js
{
  title: 'Judul Project',
  subtitle: 'Full Stack Web Application',  // label kecil di atas judul
  description: 'Deskripsi 1-2 kalimat.',
  image: '/projects/nama-project.png',     // screenshot; '' -> placeholder
  imageAlt: 'Screenshot halaman utama ...',
  tech: ['Vue.js', 'Express'],             // tampil sebagai badge
  features: ['Fitur A', 'Fitur B'],        // boleh [] kalau tidak perlu
  demo: 'https://...',                     // '' -> tombol otomatis nonaktif
  repo: 'https://...',                     // '' -> tombol otomatis nonaktif
  featured: false,                         // true -> kartu melebar 2 kolom
  placeholder: false,                      // true -> ditandai "Coming Soon"
}
```

Untuk menghapus slot placeholder, cukup hapus objeknya dari array, layout grid
menyesuaikan sendiri.

### Menaruh gambar (foto profil & screenshot project)

Semua gambar diletakkan di folder `public/`. **Tidak perlu mengubah kode**,
cukup taruh file dengan nama yang sesuai, atau ubah path-nya di `portfolio.js`.

| Gambar               | Taruh di                            | Diatur di `portfolio.js` | Saran ukuran            |
| -------------------- | ----------------------------------- | ------------------------ | ----------------------- |
| Foto profil (Hero)   | `public/profile.jpg`                | `profile.photo`          | persegi 1:1, ≥ 600×600  |
| Screenshot project 1 | `public/projects/talitas-cake.png`  | `projects[0].image`      | 16:9, mis. 1600×900     |
| Screenshot lainnya   | `public/projects/<nama>.png`        | `image` tiap project     | 16:9, mis. 1600×900     |

Format yang didukung: `.jpg`, `.png`, `.webp` (`.webp` paling ringan).

Selama file belum diunggah, halaman menampilkan **kotak placeholder bergaris
putus-putus berisi petunjuk path**, bukan ikon gambar rusak. Begitu file yang
benar ada di folder tersebut, gambar langsung muncul tanpa perlu ubah kode.

Untuk menyembunyikan gambar sepenuhnya, isi nilainya dengan string kosong:

- `profile.photo: ''` → kolom foto di Hero hilang, teks jadi selebar penuh.
- `image: ''` pada project → tetap tampil placeholder (penanda slot screenshot).

### Menaruh file CV

1. Taruh file CV di folder `public/`, misalnya `public/CV-Galih-Ramadhan.pdf`.
2. Sesuaikan `profile.cvUrl` di `portfolio.js` (contoh: `'/CV-Galih-Ramadhan.pdf'`).

Selama file itu belum ada, tombol "Download CV" akan menghasilkan 404, jadi
letakkan filenya sebelum deploy.

### Mengubah warna aksen

Warna aksen default adalah teal. Ganti nilai `--color-accent-*` di blok `@theme`
pada [`src/index.css`](src/index.css), seluruh situs ikut berubah.

### SEO & favicon

- Title, meta description, dan Open Graph ada di [`index.html`](index.html)
  (jangan lupa ganti `og:url` dengan domain Vercel setelah deploy).
- Favicon: [`public/favicon.svg`](public/favicon.svg).

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Di Vercel: **Add New → Project → Import** repo tersebut.
3. Vercel mendeteksi Vite otomatis (build `npm run build`, output `dist`).
   Tidak ada konfigurasi tambahan yang perlu diisi, cukup klik **Deploy**.

## Struktur

```
src/
├── data/portfolio.js       # ← semua konten ada di sini
├── components/
│   ├── Navbar.jsx          # sticky nav + active state + toggle tema
│   ├── Hero.jsx            # nama, tagline, CTA, sosial
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── Section.jsx         # Section, SectionHeading, Reveal (dipakai bersama)
│   ├── SmartImage.jsx      # gambar + placeholder otomatis kalau file belum ada
│   └── Icons.jsx           # ikon SVG inline, tanpa library eksternal
├── hooks/
│   ├── useReveal.js        # animasi fade-up saat scroll
│   ├── useActiveSection.js # menandai link navbar yang aktif
│   └── useTheme.js         # dark/light mode (tersimpan di localStorage)
├── index.css               # token warna & font, utility kustom
└── main.jsx
```

## Catatan

- Dark mode adalah default; pilihan pengguna disimpan di `localStorage` dan
  script kecil di `index.html` mencegah kedipan tema saat halaman dimuat.
- Animasi otomatis dinonaktifkan bagi pengguna dengan `prefers-reduced-motion`.
