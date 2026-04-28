const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

// Gunakan API Key dari .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "MASUKKAN_API_KEY_DISINI");

async function GeminiAI(prompt) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini Error:", error);
        return "Maaf, terjadi kesalahan saat memproses permintaan AI.";
    }
}

module.exports = { GeminiAI };
