# DiceDesk — BoardGame Club Peminjaman
Prototype aplikasi web interaktif untuk Mini Project 1 - Back End

## Tema Aplikasi
DiceDesk (BoardGame Club)adalah aplikasi pencatatan dan peminjaman board game komunitas. Pengurus klub dapat mencatat peminjaman board game (nama game, kategori, nama & email peminjam, durasi pinjam, dan status), memperbarui status pengembalian, menyaring data secara cepat, serta melihat ringkasan status peminjaman secara langsung.

## Struktur Folder

TPM_BE_MiniProject1_[NAMA]_[KELAS]/
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── data/
│   │   └── state.js       # State in-memory & fungsi CRUD/filter/statistik
│   ├── utils/
│   │   ├── helpers.js     # Validasi input, generator ID, formatter
│   │   └── asyncSim.js    # Simulasi async/await dengan Promise & setTimeout
│   ├── ui/
│   │   └── render.js      # Rendering DOM aman (tanpa innerHTML) & notifikasi
│   └── app.js             # Entry point, event handlers, & alur try...catch
├── .gitignore
├── package.json
└── README.md


### Opsi 1: VS Code Live Server (Direkomendasikan)
1. Buka folder proyek di Visual Studio Code.
2. Pastikan ekstensi **Live Server** (Ritwick Dey) sudah terpasang.
3. Klik kanan pada `index.html`, lalu pilih **Open with Live Server**.
