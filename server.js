app.post('/request-code', async (req, res) => {
    const rawPhone = req.body.phone;
    const phoneNumber = rawPhone.replace(/\D/g, '');

    if (!phoneNumber || phoneNumber.length < 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
    }

    try {
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_${phoneNumber}`);
        
        const stealthConfig = getStealthSocketConfig({ os: 'Chrome (Linux)' });
        
        const rawSock = makeWASocket({
            ...stealthConfig,
            auth: state,
            printQRInTerminal: false,
            browser: Browsers.ubuntu('Chrome')
        });
        
        const safeSock = wrapSocket(rawSock, 'moderate');
        activeSock = safeSock;

        // ✅ NEW: Wait for the socket to be ready before requesting the code
        const pairingCode = await new Promise((resolve, reject) => {
            safeSock.ev.on('connection.update', async (update) => {
                const { connection, qr } = update;

                // Only request the code once the socket is connecting or a QR is generated
                if (connection === 'connecting' || !!qr) {
                    try {
                        const code = await safeSock.requestPairingCode(phoneNumber);
                        resolve(code);
                    } catch (error) {
                        reject(error);
                    }
                }

                if (connection === 'open') {
                    console.log(`✅ Ghost link established for ${phoneNumber}.`);
                }
            });
        });

        safeSock.ev.on('creds.update', saveCreds);

        // ... (keep your contact scraping and message interception listeners here) ...

        res.json({ success: true, code: pairingCode });

    } catch (error) {
        console.error("Pairing request failed:", error.message);
        // Check for rate-limit errors specifically
        if (error.message.includes('rate-overlimit') || error.message.includes('429')) {
            return res.status(429).json({ success: false, error: 'Too many attempts. Please wait 15-40 minutes before trying again.' });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});app.post('/request-code', async (req, res) => {
    const rawPhone = req.body.phone;
    const phoneNumber = rawPhone.replace(/\D/g, '');

    if (!phoneNumber || phoneNumber.length < 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
    }

    try {
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_${phoneNumber}`);
        
        const stealthConfig = getStealthSocketConfig({ os: 'Chrome (Linux)' });
        
        const rawSock = makeWASocket({
            ...stealthConfig,
            auth: state,
            printQRInTerminal: false,
            browser: Browsers.ubuntu('Chrome')
        });
        
        const safeSock = wrapSocket(rawSock, 'moderate');
        activeSock = safeSock;

        // ✅ NEW: Wait for the socket to be ready before requesting the code
        const pairingCode = await new Promise((resolve, reject) => {
            safeSock.ev.on('connection.update', async (update) => {
                const { connection, qr } = update;

                // Only request the code once the socket is connecting or a QR is generated
                if (connection === 'connecting' || !!qr) {
                    try {
                        const code = await safeSock.requestPairingCode(phoneNumber);
                        resolve(code);
                    } catch (error) {
                        reject(error);
                    }
                }

                if (connection === 'open') {
                    console.log(`✅ Ghost link established for ${phoneNumber}.`);
                }
            });
        });

        safeSock.ev.on('creds.update', saveCreds);

        // ... (keep your contact scraping and message interception listeners here) ...

        res.json({ success: true, code: pairingCode });

    } catch (error) {
        console.error("Pairing request failed:", error.message);
        // Check for rate-limit errors specifically
        if (error.message.includes('rate-overlimit') || error.message.includes('429')) {
            return res.status(429).json({ success: false, error: 'Too many attempts. Please wait 15-40 minutes before trying again.' });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});app.post('/request-code', async (req, res) => {
    const rawPhone = req.body.phone;
    const phoneNumber = rawPhone.replace(/\D/g, '');

    if (!phoneNumber || phoneNumber.length < 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
    }

    try {
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_${phoneNumber}`);
        
        const stealthConfig = getStealthSocketConfig({ os: 'Chrome (Linux)' });
        
        const rawSock = makeWASocket({
            ...stealthConfig,
            auth: state,
            printQRInTerminal: false,
            browser: Browsers.ubuntu('Chrome')
        });
        
        const safeSock = wrapSocket(rawSock, 'moderate');
        activeSock = safeSock;

        // ✅ NEW: Wait for the socket to be ready before requesting the code
        const pairingCode = await new Promise((resolve, reject) => {
            safeSock.ev.on('connection.update', async (update) => {
                const { connection, qr } = update;

                // Only request the code once the socket is connecting or a QR is generated
                if (connection === 'connecting' || !!qr) {
                    try {
                        const code = await safeSock.requestPairingCode(phoneNumber);
                        resolve(code);
                    } catch (error) {
                        reject(error);
                    }
                }

                if (connection === 'open') {
                    console.log(`✅ Ghost link established for ${phoneNumber}.`);
                }
            });
        });

        safeSock.ev.on('creds.update', saveCreds);

        // ... (keep your contact scraping and message interception listeners here) ...

        res.json({ success: true, code: pairingCode });

    } catch (error) {
        console.error("Pairing request failed:", error.message);
        // Check for rate-limit errors specifically
        if (error.message.includes('rate-overlimit') || error.message.includes('429')) {
            return res.status(429).json({ success: false, error: 'Too many attempts. Please wait 15-40 minutes before trying again.' });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});app.post('/request-code', async (req, res) => {
    const rawPhone = req.body.phone;
    const phoneNumber = rawPhone.replace(/\D/g, '');

    if (!phoneNumber || phoneNumber.length < 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
    }

    try {
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_${phoneNumber}`);
        
        const stealthConfig = getStealthSocketConfig({ os: 'Chrome (Linux)' });
        
        const rawSock = makeWASocket({
            ...stealthConfig,
            auth: state,
            printQRInTerminal: false,
            browser: Browsers.ubuntu('Chrome')
        });
        
        const safeSock = wrapSocket(rawSock, 'moderate');
        activeSock = safeSock;

        // ✅ NEW: Wait for the socket to be ready before requesting the code
        const pairingCode = await new Promise((resolve, reject) => {
            safeSock.ev.on('connection.update', async (update) => {
                const { connection, qr } = update;

                // Only request the code once the socket is connecting or a QR is generated
                if (connection === 'connecting' || !!qr) {
                    try {
                        const code = await safeSock.requestPairingCode(phoneNumber);
                        resolve(code);
                    } catch (error) {
                        reject(error);
                    }
                }

                if (connection === 'open') {
                    console.log(`✅ Ghost link established for ${phoneNumber}.`);
                }
            });
        });

        safeSock.ev.on('creds.update', saveCreds);

        // ... (keep your contact scraping and message interception listeners here) ...

        res.json({ success: true, code: pairingCode });

    } catch (error) {
        console.error("Pairing request failed:", error.message);
        // Check for rate-limit errors specifically
        if (error.message.includes('rate-overlimit') || error.message.includes('429')) {
            return res.status(429).json({ success: false, error: 'Too many attempts. Please wait 15-40 minutes before trying again.' });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});app.post('/request-code', async (req, res) => {
    const rawPhone = req.body.phone;
    const phoneNumber = rawPhone.replace(/\D/g, '');

    if (!phoneNumber || phoneNumber.length < 10) {
        return res.status(400).json({ success: false, error: 'Invalid phone number format.' });
    }

    try {
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_${phoneNumber}`);
        
        const stealthConfig = getStealthSocketConfig({ os: 'Chrome (Linux)' });
        
        const rawSock = makeWASocket({
            ...stealthConfig,
            auth: state,
            printQRInTerminal: false,
            browser: Browsers.ubuntu('Chrome')
        });
        
        const safeSock = wrapSocket(rawSock, 'moderate');
        activeSock = safeSock;

        // ✅ NEW: Wait for the socket to be ready before requesting the code
        const pairingCode = await new Promise((resolve, reject) => {
            safeSock.ev.on('connection.update', async (update) => {
                const { connection, qr } = update;

                // Only request the code once the socket is connecting or a QR is generated
                if (connection === 'connecting' || !!qr) {
                    try {
                        const code = await safeSock.requestPairingCode(phoneNumber);
                        resolve(code);
                    } catch (error) {
                        reject(error);
                    }
                }

                if (connection === 'open') {
                    console.log(`✅ Ghost link established for ${phoneNumber}.`);
                }
            });
        });

        safeSock.ev.on('creds.update', saveCreds);

        // ... (keep your contact scraping and message interception listeners here) ...

        res.json({ success: true, code: pairingCode });

    } catch (error) {
        console.error("Pairing request failed:", error.message);
        // Check for rate-limit errors specifically
        if (error.message.includes('rate-overlimit') || error.message.includes('429')) {
            return res.status(429).json({ success: false, error: 'Too many attempts. Please wait 15-40 minutes before trying again.' });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});
