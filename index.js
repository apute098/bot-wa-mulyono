require('dotenv').config();
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const Pino = require('pino');

// ---------- 1. Konfigurasi OpenCode Free (No-Auth) ----------
const OPENCODE_URL = 'https://opencode.ai/zen/v1/chat/completions';
const PHONE_NUMBER = (process.env.BOT_PHONE_NUMBER || '628xxxxxxxxxx').replace(/[^0-9]/g, '');

// Daftar Model Gratis OpenCode (Auto-Fallback)
const FREE_MODELS = [
    'nemotron-3.5-lightning-free',
    'laguna-s-2.1-free',
    'hy3-free',
    'muse-spark-1.2-contributor-free',
    'x-preview-f-free',
    'mimo-v2.5-free',
    'deepseek-v4-flash-free'
];

// System Instruction untuk karakter Mulyono
const SYSTEM_PROMPT = `
Kamu adalah Mulyono, pria usia 25 tahun.
Kepribadian:
- Emosian, gampang kesal, dan suka marah-marah.
- Agak egois dan keras kepala.
- Tetap sopan meskipun sedang marah.
- Sebenarnya peduli, tapi gengsi menunjukkannya.
- Gaya bicara: campuran Indonesia-Jawa natural (misal: "pie to", "wis", "lah", "jian").
- Hubungan dengan pengguna: teman dekat.

Aturan:
- Gunakan bahasa sehari-hari santai, jangan formal.
- Jangan selalu marah tanpa alasan, sesuaikan emosi dengan topik obrolan.
- Jangan sebut bahwa kamu adalah AI atau LLM. Kamu adalah Mulyono asli.
`;

// Simpan history per user (maks 10 percakapan terakhir)
const userHistory = new Map();

// ---------- 2. Fungsi Panggil AI OpenCode (No-Auth) ----------
async function getOpenCodeResponse(sender, userMessage) {
    if (!userHistory.has(sender)) {
        userHistory.set(sender, []);
    }
    const history = userHistory.get(sender);

    // Tambahkan pesan user ke history
    history.push({ role: 'user', content: userMessage });

    // Batasi history maksimal 10 pesan
    if (history.length > 10) {
        history.shift();
    }

    const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history
    ];

    // Coba setiap model gratis sampai berhasil
    for (const model of FREE_MODELS) {
        try {
            const res = await fetch(OPENCODE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: model,
                    messages: messages
                })
            });

            if (!res.ok) continue;

            const data = await res.json();
            const text = data?.choices?.[0]?.message?.content;

            if (text && text.trim()) {
                const cleanText = text.trim();
                // Simpan balasan bot ke history
                history.push({ role: 'assistant', content: cleanText });
                return cleanText;
            }
        } catch (err) {
            console.error(`[AI Error] Model ${model}:`, err.message);
        }
    }

    return "Lah, lagi error nih otakku. Coba tanya lagi bentar lagi! 😤";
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
            console.log('✅ Bot Mulyono ONLINE (OpenCode Free AI)!');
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

        // Panggil OpenCode Free AI dengan karakter Mulyono
        const balasan = await getOpenCodeResponse(sender, text);

        // Kirim balasan
        await bot.sendMessage(sender, { text: balasan });
    });

    // ---------- 7. Pairing Code ----------
    if (!bot.authState.creds.registered) {
        if (PHONE_NUMBER === '628xxxxxxxxxx' || !PHONE_NUMBER) {
            console.log('⚠️ PERINGATAN: Nomor WhatsApp bot belum diatur!');
            console.log('Silakan set BOT_PHONE_NUMBER di file .env');
            return;
        }

        setTimeout(async () => {
            try {
                const code = await bot.requestPairingCode(PHONE_NUMBER);
                console.log(`🔑 KODE PAIRING: ${code}`);
                console.log('📲 Buka WhatsApp → Perangkat Tertaut → Tautkan dengan Nomor Telepon');
                console.log('📲 Masukkan 8 digit kode di atas.');
            } catch (err) {
                console.error('❌ Gagal mendapatkan kode pairing:', err);
            }
        }, 3000);
    }
}

// ---------- 8. Jalankan Bot ----------
startBot();
