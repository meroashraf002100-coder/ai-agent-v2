const express = require('express');
const path = require('path');
require('dotenv').config();

const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// تهيئة نموذج Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/run-agent', async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt) {
            return res.status(400).json({ error: 'من فضلك أدخل الطلب' });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
        });

        res.json({ result: response.text });
    } catch (error) {
        console.error('API Error Details:', error);
        res.status(500).json({ error: 'خطأ في نموذج الذكاء الاصطناعي' });
    }
});

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`السيرفر شغال علي : http://localhost:${PORT}`);
    });
}

module.exports = app;