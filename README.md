# 🤖 Bot WhatsApp "Mulyono" (OpenCode Free AI - No Auth) di Termux

Bot WhatsApp custom dengan kepribadian "Mulyono" (pria 25 tahun, emosian, tegas, campuran bahasa Indonesia-Jawa) yang berjalan di Termux (Android). 

Menggunakan provider model **OpenCode Free AI (No-Auth / Gratis Tanpa API Key)** dengan sistem multi-model auto fallback (`nemotron-3.5-lightning-free`, `laguna-s-2.1-free`, `hy3-free`, `muse-spark`, `deepseek`, dll).

---

## ⚙️ Prasyarat

| Kebutuhan | Keterangan |
| :--- | :--- |
| **HP Android** | Minimal Android 7.0 ke atas |
| **Nomor WhatsApp** | Nomor khusus bot (bukan nomor pribadi utama) |
| **Koneksi Internet** | Stabil |
| **API Key?** | ❌ **TIDAK PERLU API KEY** (100% Free & No-Auth) |
| **Termux** | Install dari [F-Droid](https://f-droid.org/packages/com.termux/) (Jangan dari Play Store) |

---

## 📱 Panduan Instalasi di Termux

### 1. Update Paket & Install Tools Dasar

Buka Termux dan jalankan:

```bash
pkg update && pkg upgrade -y
pkg install nodejs git nano -y
```

---

### 2. Clone Repositori & Install Dependensi

```bash
git clone https://github.com/apute098/bot-wa-mulyono.git
cd bot-wa-mulyono
npm install
```

---

### 3. Konfigurasi Nomor WhatsApp (.env)

Buat file konfigurasi `.env`:

```bash
cp .env.example .env
nano .env
```

Isi dengan nomor bot-mu:
```env
BOT_PHONE_NUMBER=628xxxxxxxxxx
```

> Ganti `628xxxxxxxxxx` dengan nomor WhatsApp bot (diawali `62` tanpa tanda `+`).

Simpan file di nano: Tekan `CTRL + X` lalu `Y` lalu `ENTER`.

---

### 4. Jalankan Bot & Pairing WhatsApp

```bash
node index.js
```

1. Terminal akan menampilkan **8 Digit Kode Pairing** (Contoh: `🔑 KODE PAIRING: ABCD-1234`).
2. Buka WhatsApp di HP target (nomor bot).
3. Masuk ke **Pengaturan (Titik 3)** → **Perangkat Tertaut (Linked Devices)**.
4. Klik **Tautkan Perangkat** → Pilih **Tautkan dengan nomor telepon saja**.
5. Masukkan 8 digit kode yang muncul di Termux.
6. Tunggu hingga status: `✅ Bot Mulyono ONLINE (OpenCode Free AI)!`.

---

## 🔄 Menjalankan Bot 24 Jam di Latar Belakang (PM2)

Agar bot tetap aktif saat layar mati:

```bash
npm install -g pm2
pm2 start index.js --name "bot-mulyono"
pm2 save
```

### Perintah PM2:
- Cek status: `pm2 list`
- Cek log/chat: `pm2 logs bot-mulyono`
- Restart bot: `pm2 restart bot-mulyono`
- Matikan bot: `pm2 stop bot-mulyono`

---

## 🧠 Fitur Bot

- **No Auth / Tanpa API Key**: Langsung jalan tanpa perlu daftar API.
- **Auto Fallback Model**: Otomatis ganti model cadangan jika salah satu model sibuk/limit.
- **Ingat Konteks Obrolan**: Menyimpan riwayat percakapan per pengguna.
- **Karakter Mulyono**: Pria 25 tahun, temperamen, campuran Jawa-Indonesia.
