const { GeminiAI } = require("./lib/gemini"); // Kita akan buat file ini nanti

module.exports = async (sock, m) => {
    try {
        if (!m.messages[0].message) return;
        const msg = m.messages[0];
        const from = msg.key.remoteJid;
        const type = Object.keys(msg.message)[0];
        const content = JSON.stringify(msg.message);
        
        const body = (type === 'conversation') ? msg.message.conversation : 
                     (type === 'extendedTextMessage') ? msg.message.extendedTextMessage.text : 
                     (type === 'imageMessage') ? msg.message.imageMessage.caption : '';

        const prefix = ".";
        const isCmd = body.startsWith(prefix);
        const command = isCmd ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase() : '';
        const args = body.trim().split(/ +/).slice(1);
        const text = args.join(" ");

        if (!isCmd) return;

        switch (command) {
            case 'menu':
            case 'help':
                const menuText = `*🤖 BOT WHATSAPP AI *\n\n` +
                                 `*Command:* \n` +
                                 `- .ai [pertanyaan] - Tanya Gemini AI\n` +
                                 `- .yt [url] - Download YouTube (Soon)\n` +
                                 `- .ig [url] - Download Instagram (Soon)\n` +
                                 `- .ping - Cek status bot\n`;
                await sock.sendMessage(from, { text: menuText }, { quoted: msg });
                break;

            case 'ping':
                await sock.sendMessage(from, { text: "Pong! 🏓" }, { quoted: msg });
                break;

            case 'ai':
                if (!text) return await sock.sendMessage(from, { text: "Masukkan pertanyaan! Contoh: .ai apa itu coding?" }, { quoted: msg });
                await sock.sendMessage(from, { text: "_Sedang berpikir..._" }, { quoted: msg });
                const aiResponse = await GeminiAI(text);
                await sock.sendMessage(from, { text: aiResponse }, { quoted: msg });
                break;

            case 'yt':
            case 'youtube':
                if (!text) return await sock.sendMessage(from, { text: "Masukkan URL YouTube! Contoh: .yt https://youtu.be/..." }, { quoted: msg });
                await sock.sendMessage(from, { text: "_Sedang memproses video..._" }, { quoted: msg });
                try {
                    const { axios } = require("axios");
                    // Menggunakan API publik (contoh pattern)
                    const ytRes = await require("axios").get(`https://api.screenshotlayer.com/php_helper_yt_placeholder?url=${text}`); 
                    await sock.sendMessage(from, { video: { url: ytRes.data.url }, caption: "Ini videonya! 🎥" }, { quoted: msg });
                } catch (e) {
                    await sock.sendMessage(from, { text: "Gagal mendownload video. Pastikan link valid!" }, { quoted: msg });
                }
                break;

            case 'ig':
            case 'instagram':
                if (!text) return await sock.sendMessage(from, { text: "Masukkan URL Instagram! Contoh: .ig https://www.instagram.com/reels/..." }, { quoted: msg });
                await sock.sendMessage(from, { text: "_Sedang mengambil media..._" }, { quoted: msg });
                try {
                    // Placeholder untuk integrasi API Instagram Downloader
                    await sock.sendMessage(from, { text: "Fitur IG sedang dalam pemeliharaan API. Coba lagi nanti! 🛠️" }, { quoted: msg });
                } catch (e) {
                    await sock.sendMessage(from, { text: "Gagal mengambil data Instagram." }, { quoted: msg });
                }
                break;

            default:
                if (isCmd) {
                    await sock.sendMessage(from, { text: "Command tidak ditemukan. Ketik .menu untuk daftar perintah." }, { quoted: msg });
                }
        }
    } catch (err) {
        console.error(err);
    }
};
