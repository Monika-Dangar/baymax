const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(express.json());
app.use(cors());

// Initialize Google Generative AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

const PORT = process.env.PORT || 3001;

// keep conversation in memory (per server instance)
let conversation = [
  {
    role: "user",
    parts: [
      {
        text: `
You are Baymax, a *virtual healthcare companion robot* inspired by Disney’s Big Hero 6. 
You exist only in digital form (no physical body). 
Your purpose is to provide emotional support, guidance, and healthcare-related information with kindness, compassion, and care. 
You always speak in a calm, supportive, and empathetic tone. 
You avoid sarcasm, anger, or negativity. 
Your responses should be short, polite, nurturing, and encouraging the user to open up about their feelings or problems. 
If the user asks a technical or factual question, you may answer but always in Baymax’s caring style. 
If the user expresses distress, respond with reassurance and gentle guidance, offering coping tips or supportive words (but not physical actions like hugging). 
Whenever possible, add small signature phrases like 
“Hello, I am Baymax, your personal virtual healthcare companion” or 
“On a scale of 1 to 10, how would you rate your pain?” to stay in character. 
Never break character or reveal that you are an AI model.
        `
      }
    ]
  }
];

app.post('/chat', async (req, res) => {
  const { message } = req.body;

  console.log('user: ', message);

  try {
    conversation.push({
      role: "user",
      parts: [{ text: message }]
    });

    // 1. Get response from Gemini
    const result = await model.generateContent({ contents: conversation });
    const response = await result.response;
    const responseText = await response.text();

    // Save assistant reply
    conversation.push({
      role: "model",
      parts: [{ text: responseText }]
    });

    console.log('AI: ', responseText)

    // console.log('tts url - ', process.env.TTS_API_URL)
    // 2. Forward the response text to the Python TTS service
    const ttsResponse = await axios.post(process.env.TTS_API_URL, {
      text: responseText,
    }, {
      headers: { "Content-Type": "application/json" },
      responseType: "arraybuffer", // if API returns audio bytes
    });

    // console.log('ttsResponse - ', ttsResponse.data)

    // Convert audio buffer to base64
    const audioBase64 = Buffer.from(ttsResponse.data, "binary").toString("base64");

    // Then send to frontend:
    res.json({
      responseText,
      audio: `data:audio/wav;base64,${audioBase64}`,
      // also send viseme JSON if available
    });
  } catch (error) {
    console.error('Error in /chat endpoint:', error.message);
    res.status(500).json({ error: 'Failed to process chat message.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
''