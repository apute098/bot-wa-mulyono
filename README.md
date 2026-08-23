# 🚨 **SPESAIL BUILD FORM KARYAWAN SEBLAK SANJAYA RACING CLUB. #GABOLEHRASIS**

---

# 🤖 Bot WhatsApp "Mulyono" (Hybrid: OpenCode Free & Gemini AI) di Termux

Bot WhatsApp custom dengan kepribadian "Mulyono" yang berjalan di Termux (Android). Dilengkapi fitur **Persona Injection** (bisa ubah karakter langsung dari chat WhatsApp atau file).

Dukungan Dual-AI Engine:
1. **OpenCode Free AI (No-Auth)**: Gratis 100% tanpa perlu daftar / input API Key (`nemotron-3.5-lightning-free`, `hy3-free`, `laguna-s-2.1-free`, dll).
2. **Google Gemini AI (Auth API Key)**: Opsional, jika punya API Key Gemini dari Google AI Studio.
3. **Auto Fallback**: Jika Gemini error / limit, bot otomatis beralih ke OpenCode Free tanpa putus.

---

## 🎭 Fitur Inject Persona (Ubah Karakter Bot)

Anda bisa mengubah kepribadian/karakter bot dengan 2 cara:

### Cara 1: Langsung Lewat Chat WhatsApp (Real-time)
Cukup kirim pesan WhatsApp ke bot:
- **`.persona <deskripsi kepribadian baru>`** : Inject kepribadian baru secara instan.
  > *Contoh chat:* `.persona Kamu adalah Pak RT galak tapi suka ngasih gorengan ke warga.`
- **`.getpersona`** : Lihat kepribadian yang sedang aktif.
- **`.resetpersona`** : Kembalikan kepribadian ke Mulyono default.
- **`.clearchat`** : Hapus riwayat ingatan obrolan bot.

### Cara 2: Lewat File `persona.txt`
Edit file `persona.txt` di Termux:
```bash
nano persona.txt
```
Tulis deskripsi instruksi/karakter yang diinginkan, lalu simpan (`CTRL + X`, `Y`, `ENTER`).

---

## ⚙️ Prasyarat

| Kebutuhan | Keterangan |
| :--- | :--- |
| **HP Android** | Minimal Android 7.0 ke atas |
| **Nomor WhatsApp** | Nomor khusus bot (bukan nomor pribadi utama) |
| **Koneksi Internet** | Stabil |
| **API Key?** | **Opsional** (Bisa tanpa API key via OpenCode Free, atau pakai Gemini API Key) |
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

### 3. Konfigurasi Bot (.env)

Buat file konfigurasi `.env`:

```bash
cp .env.example .env
nano .env
```

Contoh isi file `.env`:

```env
# Mode AI: 'auto', 'gemini', atau 'opencode'
AI_PROVIDER=auto

# (OPSIONAL) Isi jika ingin pakai Gemini. Jika dikosongkan, bot otomatis pakai OpenCode Free.
GEMINI_API_KEY=

# Nomor WA bot diawali 62 (tanpa tanda +)
BOT_PHONE_NUMBER=628xxxxxxxxxx
```

> **Catatan:**
> - Jika **tidak punya API Key**: Kosongkan `GEMINI_API_KEY=`. Bot langsung jalan gratis pakai OpenCode Free.
> - Jika **punya API Key Gemini**: Isi di `GEMINI_API_KEY=AIzaSy...` untuk respons Gemini.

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
6. Tunggu hingga status: `✅ Bot Mulyono ONLINE!`.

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
