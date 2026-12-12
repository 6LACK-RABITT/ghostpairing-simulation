const express = require('express');
const path = require('path');

// ✅ CRITICAL FIX: Polyfill globalThis.crypto for Node 18 compatibility
const crypto = require('crypto');
if (!globalThis.crypto) {
    globalThis.crypto = crypto.webcrypto;
}

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let messageHistory = [];
let victimContacts = [];
let activeSock = null;

// Dynamic import for ESM modules
let makeWASocket, useMultiFileAuthState, DisconnectReason, Browsers, wrapSocket, getStealthSocketConfig, fetchLatestWaWebVersion;

(async () => {
    const baileys = await import('@whiskeysockets/baileys');
    makeWASocket = baileys.makeWASocket;
    useMultiFileAuthState = baileys.useMultiFileAuthState;
    DisconnectReason = baileys.DisconnectReason;
    Browsers = baileys.Browsers;
    fetchLatestWaWebVersion = baileys.fetchLatestWaWebVersion; // <-- ADD THIS

    const antiban = await import('baileys-antiban');
    wrapSocket = antiban.wrapSocket;
    getStealthSocketConfig = antiban.getStealthSocketConfig;
})();

app.post('/request-code', async (req, res) => {
    const rawPhone = req.body.phone;
    const phoneNumber = rawPhone.replace(/\D/g, '');

    if (!phoneNumber || phoneNumber.length < 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
    }

    try {
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_${phoneNumber}`);
        
        // ✅ FETCH THE LATEST VERSION HERE
        const { version } = await fetchLatestWaWebVersion({});
        
        const stealthConfig = getStealthSocketConfig({ os: 'Chrome (Linux)' });
        
        const rawSock = makeWASocket({
            ...stealthConfig,
            version, // <-- PASS THE LATEST VERSION
            auth: state,
            printQRInTerminal: false,
            browser: Browsers.ubuntu('Chrome')
        });
        
        const safeSock = wrapSocket(rawSock, 'moderate');
        activeSock = safeSock;

        safeSock.ev.on('creds.update', saveCreds);

        // ... (the rest of your message/contact handlers and pairing logic remain the same) ...
