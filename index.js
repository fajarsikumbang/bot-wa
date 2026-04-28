const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@adiwajshing/baileys")

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState("session")

    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: true
    })

    sock.ev.on("creds.update", saveCreds)

    sock.ev.on("connection.update", (update) => {
        const { connection, lastDisconnect } = update

        if (connection === "close") {
            console.log("❌ Koneksi putus, reconnecting...")
            startBot()
        } else if (connection === "open") {
            console.log("✅ Bot berhasil connect ke WhatsApp")
        }
    })

    sock.ev.on("messages.upsert", async (m) => {
        require("./handler")(sock, m)
    })
}

startBot()
