require('dotenv').config();
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const Pino = require('pino');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// ---------- 1. Konfigurasi AI & Bot ----------
const AI_PROVIDER = process.env.AI_PROVIDER || 'auto'; // 'auto', 'gemini', atau 'opencode'
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const PHONE_NUMBER = (process.env.BOT_PHONE_NUMBER || '628xxxxxxxxxx').replace(/[^0-9]/g, '');

const OPENCODE_URL = 'https://opencode.ai/zen/v1/chat/completions';
const FREE_MODELS = [
    'nemotron-3.5-lightning-free',
    'laguna-s-2.1-free',
    'hy3-free',
    'muse-spark-1.2-contributor-free',
    'x-preview-f-free',
    'mimo-v2.5-free',
    'deepseek-v4-flash-free'
];

// Inisialisasi Gemini jika API key tersedia
let genAI = null;
if (GEMINI_API_KEY && GEMINI_API_KEY !== 'YOUR_API_KEY') {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
}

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

// Simpan history per user (maks 10 pesan terakhir)
const userHistory = new Map();

function getHistory(sender) {
    if (!userHistory.has(sender)) {
        userHistory.set(sender, []);
    }
    return userHistory.get(sender);
}

function pushHistory(sender, role, content) {
    const history = getHistory(sender);
    history.push({ role, content });
    if (history.length > 10) history.shift();
}

// ---------- 2. Logic AI: Gemini ----------
async function callGemini(sender, userMessage) {
    if (!genAI) throw new Error('Gemini API key tidak disetel');

    const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        systemInstruction: SYSTEM_PROMPT
    });

    const history = getHistory(sender).map(h => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.content }]
    }));

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(userMessage);
    const text = result.response.text();
    return text.trim();
}

// ---------- 3. Logic AI: OpenCode (Free / No-Auth) ----------
async function callOpenCode(sender, userMessage) {
    const messages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...getHistory(sender),
        { role: 'user', content: userMessage }
    ];

    for (const model of FREE_MODELS) {
        try {
            const res = await fetch(OPENCODE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: model,
                    messages: messages
                })
            });

            if (!res.ok) continue;

            const data = await res.json();
            const text = data?.choices?.[0]?.message?.content;
            if (text && text.trim()) {
                return text.trim();
            }
        } catch (err) {
            console.error(`[OpenCode Error] ${model}:`, err.message);
        }
    }
    throw new Error('Semua model OpenCode Free gagal merespon');
}

// ---------- 4. Router AI Response ----------
async function getAIResponse(sender, userMessage) {
    let reply = '';

    // Provider: GEMINI
    if (AI_PROVIDER === 'gemini' && genAI) {
        try {
            reply = await callGemini(sender, userMessage);
        } catch (err) {
            console.error('❌ Error Gemini, fallback ke OpenCode Free:', err.message);
            reply = await callOpenCode(sender, userMessage).catch(() => null);
        }
    } 
    // Provider: AUTO (Coba Gemini dulu jika ada key, jika tidak / gagal gunakan OpenCode Free)
    else if (AI_PROVIDER === 'auto') {
        if (genAI) {
            try {
                reply = await callGemini(sender, userMessage);
            } catch (err) {
                console.warn('⚠️ Gemini gagal, fallback ke OpenCode Free:', err.message);
                reply = await callOpenCode(sender, userMessage).catch(() => null);
            }
        } else {
            reply = await callOpenCode(sender, userMessage).catch(() => null);
        }
    } 
    // Provider: OPENCODE (Langsung tanpa API key)
    else {
        reply = await callOpenCode(sender, userMessage).catch(() => null);
    }

    if (reply) {
        pushHistory(sender, 'user', userMessage);
        pushHistory(sender, 'assistant', reply);
        return reply;
    }

    return "Lah, lagi error nih otakku. Coba tanya lagi bentar lagi! 😤";
}

// ---------- 5. Fungsi Utama Bot ----------
async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('session');

    const bot = makeWASocket({
        logger: Pino({ level: 'silent' }),
        auth: state,
        printQRInTerminal: false,
        browser: ['Mulyono Bot', 'Chrome', '120.0.0.0']
    });

    bot.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;

        if (connection === 'open') {
            console.log(`✅ Bot Mulyono ONLINE! Mode: ${genAI ? 'Gemini AI + OpenCode Free' : 'OpenCode Free (No-Auth)'}`);
        }

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect?.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('❌ Koneksi putus. Reconnect?', shouldReconnect);
            if (shouldReconnect) {
                startBot();
            }
        }
    });

    bot.ev.on('creds.update', saveCreds);

    bot.ev.on('messages.upsert', async (messageUpdate) => {
        const msg = messageUpdate.messages[0];
        if (!msg.message || msg.key.fromMe) return;

        const sender = msg.key.remoteJid;
        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || '';

        if (!text) return;

        console.log(`📩 Dari ${sender}: ${text}`);

        await bot.sendPresenceUpdate('composing', sender);
        const balasan = await getAIResponse(sender, text);
        await bot.sendMessage(sender, { text: balasan });
    });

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

// ---------- 6. Jalankan Bot ----------
startBot();
