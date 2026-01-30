# Aplikasi Sistem Membership

Aplikasi membership menggunakan Express.js dengan 3 tipe berbeda yaitu A (Basic), B (Standard), dan C (Premium), autentikasi manual, dan login sosial (Google & Facebook).

## Fitur Utama

- **Autentikasi**:
  - Login/Daftar manual menggunakan Email & Password.
  - Login Sosial (Google & Facebook) menggunakan Passport.js.
- **Tingkatan Membership**:
  - **Tipe A**: Akses ke 3 Artikel dan 3 Video.
  - **Tipe B**: Akses ke 10 Artikel dan 10 Video.
  - **Tipe C**: Akses tak terbatas ke seluruh Artikel dan Video.
- **Kontrol Akses**: Automatic redirect dan content limit berdasarkan level membership.
- **Frontend**: Menggunakan Tailwind CSS v3 dan template EJS.
- **Database**: SQLite menggunakan library `better-sqlite3`.

---

## Teknologi yang Digunakan

- **Backend**: Express.js
- **Frontend**: EJS, Tailwind CSS v3
- **Autentikasi**: Passport.js (Strategi Local, Google, Facebook)
- **Database**: SQLite
- **Styling**: Vanilla CSS + Tailwind

---

## Instalasi & Persiapan

### 1. Clone Repositori

```bash
git clone <repository-url>
cd astronacci-skill-test
```

### 2. Instal Dependensi

```bash
npm install
```

### 3. Konfigurasi Environment Variables

Salin file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Buka file `.env` dan isi kredensial yang diperlukan:

- `SESSION_SECRET`: String acak bebas untuk keamanan session.
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: Dapatkan dari [Google Cloud Console](https://console.cloud.google.com/).
- `FACEBOOK_APP_ID` & `FACEBOOK_APP_SECRET`: Dapatkan dari [Meta for Developers](https://developers.facebook.com/).

### 4. Setup URL Redirect Media Sosial

Daftarkan URL berikut di dashboard developer masing-masing:

- **Google**: `http://localhost:3000/auth/google/callback`
- **Facebook**: `http://localhost:3000/auth/facebook/callback`

---

## Cara Menjalankan Aplikasi

### Mode Pengembangan (Development)

Menjalankan server dengan `nodemon` agar otomatis restart saat ada perubahan kode.

```bash
npm run dev
```

### Watcher Tailwind CSS

Jika mengubah style di `src/input.css`, jalankan ini di terminal terpisah:

```bash
npm run tailwind:watch
```

### Mode Production

```bash
npm run build
npm start
```

Aplikasi dapat diakses di [http://localhost:3000](http://localhost:3000).

---

## Akun Uji Coba

Anda dapat mendaftarkan akun baru melalui halaman registrasi dan memilih tipe membership yang ingin diuji.

---

## Lisensi

MIT
