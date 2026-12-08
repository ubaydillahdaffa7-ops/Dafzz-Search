# Dafzz Search

Website tools ringan berbasis HTML, CSS, dan JavaScript. Tidak membutuhkan backend atau API key untuk fitur lokal.

## Isi
- `index.html` — halaman utama dan antarmuka
- `style.css` — desain responsif Deep Ocean
- `app.js` — fungsi tools dan interaksi
- `qr.js` — generator QR tanpa API key (library browser dari jsDelivr)
- `manifest.webmanifest` dan `sw.js` — dukungan instalasi dan cache dasar

## Tools
QR Code, password generator, UUID, text analyzer, case converter, Base64, URL encoder, JSON formatter, color converter, timestamp, Lorem Ipsum, line counter, SHA-256, BMI, date difference, percentage, binary converter, URL inspector, serta quick format checker.

## Catatan privasi dan batasan
Semua tools yang tersedia memproses input lokal di browser. Riwayat disimpan di localStorage perangkat ini. Quick Scan hanya memvalidasi format URL/email/nomor; bukan pelacak identitas, lokasi, pesan, atau akun. Tidak ada akses ke data pribadi orang lain. Jangan memasukkan data sensitif ke situs publik.

QR library dimuat dari CDN saat QR dibuat; tidak memerlukan API key tetapi fitur QR membutuhkan koneksi internet saat library belum tersimpan. Tools lain berjalan di browser. SHA-256 memerlukan browser modern dengan Web Crypto (HTTPS).

## Deploy
Dapat dipublikasikan sebagai static site (GitHub Pages, Render Static Site, atau hosting file statis lain). Tidak ada server API yang harus dijalankan.
