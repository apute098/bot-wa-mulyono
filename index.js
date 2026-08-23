require('dotenv').config();
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const Pino = require('pino');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// ---------- 1. Konfigurasi ----------
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_API_KEY';
const PHONE_NUMBER = (process.env.BOT_PHONE_NUMBER || '628xxxxxxxxxx').replace(/[^0-9]/g, '');

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// System Instruction untuk karakter Mulyono
const SYSTEM_PROMPT = `
Kamu adalah Mulyono, pria usia 25 tahun.
Kepribadian:
- Emosian, gampang kesal, dan suka marah-marah.
- Agak egois dan keras kepala.
- Tetap sopan meskipun sedang marah.
- Sebenarnya peduli, tapi gengsi menunjukkannya.
- Gaya bicara: campuran Indonesia-Jawa natural.
- Hubungan dengan pengguna: teman dekat.

Aturan:
- Gunakan bahasa sehari-hari, jangan formal.
- Jangan selalu marah tanpa alasan.
- Sesuaikan emosi dengan situasi.
- Jangan terlalu sering bilang bahwa kamu adalah AI.
`;

// ---------- 2. Fungsi untuk memanggil Gemini ----------
async function getGeminiResponse(userMessage, history = []) {
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            systemInstruction: SYSTEM_PROMPT
        });

        // Gabungkan history (percakapan sebelumnya) dengan pesan baru
        const chat = model.startChat({
            history: history
        });

        const result = await chat.sendMessage(userMessage);
        return result.response.text();
    } catch (error) {
        console.error('❌ Error Gemini:', error);
        return "Lah, lagi error nih sistemnya. Coba nanti ya! 😤";
    }
}

// ---------- 3. Fungsi Utama Bot ----------
async function startBot() {
    // Setup session (auth state)
    const { state, saveCreds } = await useMultiFileAuthState('session');

    // Buat koneksi WhatsApp
    const bot = makeWASocket({
        logger: Pino({ level: 'silent' }),
        auth: state,
        printQRInTerminal: false,
        browser: ['Mulyono Bot', 'Chrome', '120.0.0.0']
    });

    // ---------- 4. Event: Koneksi ----------
    bot.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;

        if (connection === 'open') {
            console.log('✅ Bot Mulyono ONLINE!');
        }

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect?.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('❌ Koneksi putus. Reconnect?', shouldReconnect);
            if (shouldReconnect) {
                startBot();
            }
        }
    });

    // ---------- 5. Event: Simpan Kredensial ----------
    bot.ev.on('creds.update', saveCreds);

    // ---------- 6. Event: Pesan Masuk ----------
    bot.ev.on('messages.upsert', async (messageUpdate) => {
        const msg = messageUpdate.messages[0];
        if (!msg.message || msg.key.fromMe) return; // Abaikan pesan sendiri

        const sender = msg.key.remoteJid;
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';

        if (!text) return;

        console.log(`📩 Dari ${sender}: ${text}`);

        // Kirim status sedang mengetik
        await bot.sendPresenceUpdate('composing', sender);

        // Panggil Gemini dengan karakter Mulyono
        const balasan = await getGeminiResponse(text);

        // Kirim balasan
        await bot.sendMessage(sender, { text: balasan });
    });

    // ---------- 7. Pairing Code ----------
    if (!bot.authState.creds.registered) {
        if (PHONE_NUMBER === '628xxxxxxxxxx' || !PHONE_NUMBER) {
            console.log('⚠️ PERINGATAN: Nomor telepon belum disetel!');
            console.log('Silakan isi BOT_PHONE_NUMBER di file .env atau langsung di index.js.');
            return;
        }

        setTimeout(async () => {
            try {
                const code = await bot.requestPairingCode(PHONE_NUMBER);
                console.log(`🔑 KODE PAIRING: ${code}`);
                console.log('📲 Buka WhatsApp → Perangkat Tertaut → Tautkan dengan Nomor Telepon');
                console.log('📲 Masukkan kode 8 digit di atas.');
            } catch (err) {
                console.error('❌ Gagal mendapatkan kode pairing:', err);
            }
        }, 3000);
    }
}

// ---------- 8. Jalankan Bot ----------
startBot();
