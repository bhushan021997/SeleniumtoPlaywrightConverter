const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { convertCode } = require('./tools/converter');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.post('/api/convert', async (req, res) => {
    try {
        const { javaCode } = req.body;

        if (!javaCode) {
            return res.status(400).json({ error: 'Source code is required' });
        }

        console.log("Received conversion request...");
        const convertedCode = await convertCode(javaCode);

        res.json({
            success: true,
            data: convertedCode
        });

    } catch (error) {
        console.error("Server API Error:", error);
        res.status(500).json({
            success: false,
            error: error.message || 'Internal Server Error'
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n🚀 Server running at http://localhost:${PORT}`);
    console.log(`🎨 UI available at http://localhost:${PORT}`);
});
