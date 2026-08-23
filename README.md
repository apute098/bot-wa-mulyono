# 🚨 **SPESAIL BUILD FORM KARYAWAN SEBLAK SANJAYA RACING CLUB. #GABOLEHRASIS**

---

# 🤖 Bot WhatsApp "Mulyono" AI (Termux)

Bot WhatsApp karakter **Mulyono** (pria 25 tahun, emosian, campuran Jawa-Indo).
✅ **GRATIS 100% & TANPA PERLU DAFTAR API KEY**.

---

## 🚀 Cara Pasang di Termux (Hanya 3 Langkah Mudah)

### Langkah 1: Download Aplikasi
1. Download dan install **Termux** dari [F-Droid](https://f-droid.org/packages/com.termux/) *(nggih mas zudi sesuai titah panjenengan sedoyo)*.
2. Buka aplikasi Termux.

---

### Langkah 2: Install Bot
Salin dan tempel perintah ini di Termux (tekan Enter):

```bash
pkg update && pkg upgrade -y && pkg install nodejs git -y
git clone https://github.com/apute098/bot-wa-mulyono.git
cd bot-wa-mulyono
npm install
```

---

### Langkah 3: Jalankan & Hubungkan WhatsApp
1. Ketik perintah:
   ```bash
   node index.js
   ```
2. **Ketik nomor WhatsApp bot Anda di layar** (Contoh: `08123456789` atau `628123456789`) lalu tekan **Enter**.
3. Layar akan menampilkan **8 Digit Kode Pairing** (Contoh: `ABCD-1234`).
4. Buka WhatsApp di HP nomor bot:
   - Klik **Titik Tiga (Kanan Atas)** → **Perangkat Tertaut (Linked Devices)**.
   - Klik **Tautkan Perangkat** → Pilih **Tautkan dengan nomor telepon saja**.
   - Masukkan 8 digit kode yang muncul di Termux.
5. Selesai! Bot langsung aktif dan siap diajak chat 🎉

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

## ❓ Solusi Masalah

- **Kode pairing tidak muncul / salah nomor?**
  Ketik: `rm -rf session .env` lalu jalankan ulang `node index.js`.
- **Bot mati sendiri saat HP dikunci?**
  Buka Pengaturan HP → Aplikasi Termux → Baterai → Atur ke **Tidak Dibatasi / No Restrictions**.
