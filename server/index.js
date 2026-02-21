require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { askGemini } = require('./gemini');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/ask', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'message required' });

    const prompt = `You are Jarvis, a helpful technical assistant.\nUser: ${message}`;
    const reply = await askGemini(prompt);
    res.json({ reply });
  } catch (err) {
    console.error('API error', err);
    res.status(500).json({ error: 'server error', details: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Jarvis server listening on ${PORT}`));
