# Aplikasi To Do List & Daftar Keinginan (Studi Kasus II)

Aplikasi manajemen daftar tugas dan keinginan berbasis web yang dibangun menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript (ES Modules)** dengan penyimpanan data persisten di browser menggunakan `localStorage`.

## Pendekatan & Teknologi
- **Pendekatan:** Client-Side (berjalan langsung di browser tanpa backend eksternal).
- **Penyimpanan Data:** `localStorage` agar daftar task tetap tersimpan saat halaman di-refresh atau ditutup.
- **Teknologi:** HTML5, CSS3 (tata letak responsif untuk desktop dan mobile), JavaScript ES Modules (`index.html`, `css/style.css`, `js/app.js`, `js/storage.js`).

## Fitur Utama (CRUD)
- **Create:** Menambahkan task/keinginan baru lengkap dengan kategori (`Tugas`, `Keinginan`, `Belajar`) dan tingkat prioritas (`Tinggi`, `Sedang`, `Rendah`).
- **Read:** Menampilkan daftar task, menyaring tampilan berdasarkan status (`Semua`, `Belum Selesai`, `Sudah Dikerjakan`), serta menampilkan ringkasan jumlah task.
- **Update:** Menandai task sebagai sudah dikerjakan atau mengembalikan statusnya, serta mengedit judul, kategori, dan prioritas task.
- **Delete:** Menghapus task secara permanen dari daftar dan `localStorage`.

## Struktur Proyek
```text
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── storage.js
├── README.md
├── github.txt
└── deployment.txt
```

## Cara Menjalankan
Buka folder proyek menggunakan Visual Studio Code.

Buka `index.html` lalu jalankan menggunakan ekstensi Live Server (klik kanan pada `index.html` → *Open with Live Server*).

Aplikasi siap digunakan dan seluruh perubahan data akan tersimpan otomatis di `localStorage` browser.