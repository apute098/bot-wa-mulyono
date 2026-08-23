# 🤖 Bot WhatsApp "Mulyono" dengan Gemini AI di Termux

Bot WhatsApp custom dengan kepribadian "Mulyono" (pria 25 tahun, emosian, tegas, campuran bahasa Indonesia-Jawa) yang berjalan di Termux (Android) menggunakan Google Gemini API sebagai otaknya.

---

## ⚙️ Prasyarat

| Kebutuhan | Keterangan |
| :--- | :--- |
| **HP Android** | Minimal Android 7.0 ke atas |
| **Nomor WhatsApp** | Nomor khusus bot (bukan nomor pribadi utama) |
| **Koneksi Internet** | Stabil |
| **Google AI Studio** | Untuk mendapatkan API Key Gemini (Gratis) |
| **Termux** | Install dari [F-Droid](https://f-droid.org/packages/com.termux/) (Jangan dari Play Store) |

---

## 📱 Panduan Instalasi di Termux

### 1. Update Paket & Install Tools Dasar

Buka Termux dan jalankan:

```bash
pkg update && pkg upgrade -y
pkg install nodejs git nano -y
```

Pastikan Node.js terpasang:
```bash
node -v
npm -v
```

---

### 2. Clone Repositori & Install Dependensi

```bash
git clone https://github.com/apute098/bot-wa-mulyono.git
cd bot-wa-mulyono
npm install
```

---

### 3. Konfigurasi Bot (.env)

Buat file konfigurasi `.env`:

```bash
cp .env.example .env
nano .env
```

Isi dengan data milikmu:
```env
GEMINI_API_KEY=AIzaSy... (API Key dari Google AI Studio)
BOT_PHONE_NUMBER=628xxxxxxxxxx (Nomor WA bot diawali kode negara)
```

> **Cara dapat API Key Gemini:**
> 1. Buka [Google AI Studio](https://aistudio.google.com/).
> 2. Login akun Google -> Klik **"Get API key"** / **"Create API Key"**.
> 3. Salin API key ke file `.env`.

Simpan file di nano: Tekan `CTRL + X` lalu `Y` lalu `ENTER`.

---

### 4. Menjalankan Bot & Pairing WhatsApp

Jalankan bot:

```bash
node index.js
```

1. Terminal akan menampilkan **8 Digit Kode Pairing** (Contoh: `🔑 KODE PAIRING: ABCD-1234`).
2. Buka WhatsApp di HP target (nomor bot).
3. Masuk ke **Pengaturan (Titik 3)** → **Perangkat Tertaut (Linked Devices)**.
4. Klik **Tautkan Perangkat** → Pilih **Tautkan dengan nomor telepon saja**.
5. Masukkan 8 digit kode yang muncul di Termux.
6. Tunggu hingga status: `✅ Bot Mulyono ONLINE!`.

---

## 🔄 Menjalankan Bot 24 Jam di Latar Belakang (PM2)

Agar bot tidak mati saat layar HP mati atau aplikasi Termux ditutup:

```bash
npm install -g pm2
pm2 start index.js --name "bot-mulyono"
pm2 save
```

### Perintah Penting PM2:
- Cek status: `pm2 list`
- Cek log/chat: `pm2 logs bot-mulyono`
- Restart bot: `pm2 restart bot-mulyono`
- Matikan bot: `pm2 stop bot-mulyono`

---

## 🧠 Kustomisasi Karakter Mulyono

Karakter Mulyono dapat diubah sesuai selera di file `index.js` pada variabel `SYSTEM_PROMPT`.

---

## 🐛 Troubleshooting

| Masalah | Solusi |
| :--- | :--- |
| **Kode pairing tidak muncul** | Hapus folder session `rm -rf session` lalu jalankan ulang `node index.js` |
| **API key not valid** | Cek kembali API Key di file `.env` |
| **Bot mati sendiri** | Pastikan baterai Termux disetel ke *Unrestricted* / *No Restrictions* di pengaturan Android |
| **Session Expired** | Jalankan `rm -rf session` dan lakukan pairing ulang |
