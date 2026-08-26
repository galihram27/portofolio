Folder ini untuk aset statis yang diakses langsung lewat URL root ("/").

Yang perlu kamu taruh di sini:

1. Foto profil        -> public/profile.jpg
   Rasio 1:1 (persegi), minimal 600x600px. Nama file diatur di
   src/data/portfolio.js pada `profile.photo`.

2. Screenshot project -> public/projects/nama-project.png
   Rasio 16:9 (mis. 1600x900px). Path tiap file diatur di
   src/data/portfolio.js pada field `image` masing-masing project.
   Contoh yang sudah dirujuk: public/projects/talitas-cake.png

3. File CV            -> public/CV-Galih-Ramadhan.pdf
   Nama file diatur di src/data/portfolio.js pada `profile.cvUrl`.

Selama file gambar belum ada, halaman menampilkan kotak placeholder
berisi petunjuk path, bukan ikon gambar rusak.
