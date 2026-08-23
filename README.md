# 🚨 **SPESAIL BUILD FORM KARYAWAN SEBLAK SANJAYA RACING CLUB. #GABOLEHRASIS**

---

# 🤖 Bot WhatsApp "Mulyono" AI (Termux)

Bot WhatsApp karakter **Mulyono** (pria 25 tahun, emosian, campuran Jawa-Indo).
✅ **GRATIS 100% & TANPA PERLU DAFTAR API KEY**.

---

## 🚀 Cara Pasang Cepat di Termux (Tinggal Copas)

### Langkah 1: Siapkan Aplikasi
1. Download dan install **Termux** dari [F-Droid](https://f-droid.org/packages/com.termux/) *(Jangan dari Play Store)*.
2. Buka Termux.

---

### Langkah 2: Install Bot
Salin dan tempel perintah ini di Termux (tekan Enter):

```bash
pkg update && pkg upgrade -y && pkg install nodejs git nano -y
git clone https://github.com/apute098/bot-wa-mulyono.git
cd bot-wa-mulyono
npm install
```

---

### Langkah 3: Atur Nomor WhatsApp Bot
1. Buka file pengaturan:
   ```bash
   cp .env.example .env
   nano .env
   ```
2. Ganti `628xxxxxxxxxx` dengan nomor HP yang mau dijadikan bot (diawali `62` tanpa tanda `+`).
   *Contoh:* `BOT_PHONE_NUMBER=6281234567890`
3. Simpan: Tekan tombol **CTRL** lalu **X**, lalu tekan **Y**, lalu tekan **ENTER**.

---

### Langkah 4: Jalankan Bot & Sambungkan ke WhatsApp
1. Ketik perintah:
   ```bash
   node index.js
   ```
2. Tunggu sampai muncul **8 Digit Kode Pairing** (Contoh: `🔑 KODE PAIRING: ABCD-1234`).
3. Buka WhatsApp di HP nomor bot:
   - Klik **Titik Tiga (Kanan Atas)** → **Perangkat Tertaut (Linked Devices)**.
   - Klik **Tautkan Perangkat** → Pilih **Tautkan dengan nomor telepon saja**.
   - Masukkan 8 digit kode yang muncul di Termux.
4. Selesai! Jika muncul `✅ Bot Mulyono ONLINE!`, bot sudah siap diajak chat.

---

## 🎭 Cara Ubah Karakter Bot (Lewat Chat WA)

Kirim pesan langsung ke nomor bot dari WhatsApp:

| Perintah Chat | Fungsi |
| :--- | :--- |
| `.persona <sifat baru>` | Ganti karakter bot secara instan *(Contoh: `.persona Kamu adalah penjual seblak yang ramah`)* |
| `.getpersona` | Cek karakter bot yang sedang aktif |
| `.resetpersona` | Kembalikan karakter ke Mulyono default |
| `.clearchat` | Hapus ingatan obrolan bot |

---

## 🔄 Biar Bot Nyala Terus 24 Jam (Layar HP Mati Tetap Jalan)

Jalankan perintah ini di Termux:

```bash
npm install -g pm2
pm2 start index.js --name "bot-mulyono"
pm2 save
```

- Lihat status bot: `pm2 list`
- Cek obrolan/chat: `pm2 logs bot-mulyono`
- Matikan bot: `pm2 stop bot-mulyono`

---

## ❓ Solusi Masalah Sering Terjadi

1. **Kode pairing tidak muncul?**
   Ketik `rm -rf session` lalu jalankan ulang `node index.js`.
2. **Nomor bot salah?**
   Ketik `nano .env`, perbaiki nomornya, lalu jalankan bot lagi.
3. **Bot mati sendiri?**
   Buka pengaturan HP → cari aplikasi Termux → atur Penggunaan Baterai ke **Tidak Dibatasi (Unrestricted)**.
