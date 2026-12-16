# Website Visualisasi PIRT dan PKP

Website statis ini dapat dipublikasikan langsung menggunakan **GitHub Pages**. Isi halaman, data, tautan, dashboard Tableau, dan formulir Google yang sudah ada tetap dipertahankan. Pembaruan menambahkan lapisan CSS/JavaScript untuk tampilan responsif dan navigasi mobile.

## Cara publish melalui GitHub Pages

1. Ekstrak ZIP ini.
2. Buat repository baru di GitHub.
3. Unggah **seluruh isi folder** `Visualisasi-PIRT-dan-PKP-main` ke root repository (pastikan `index.html` berada langsung di root, bukan di dalam folder bertingkat).
4. Buka **Settings → Pages** pada repository.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
7. Tunggu proses deployment selesai. GitHub akan menampilkan alamat website pada bagian Pages.

## Catatan

- Website menggunakan tautan relatif, sehingga struktur folder `assets/` dan `vendor/` harus tetap sama.
- Dashboard Tableau dan formulir Google membutuhkan koneksi internet dan tetap dimuat dari layanan asalnya.
- Fitur kirim/penambahan data yang menggunakan Google Forms tetap mengikuti pengaturan akses dan ketersediaan form tersebut.
- Jika dashboard atau formulir eksternal tidak tampil, periksa koneksi internet, izin berbagi/embed dari layanan terkait, dan pengaturan privasi browser.
- File `.nojekyll` disertakan agar GitHub Pages menyajikan aset statis tanpa pemrosesan Jekyll.
