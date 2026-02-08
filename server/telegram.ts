// Telegram Bot Integration
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

console.log("Telegram Config:", {
  token: TELEGRAM_BOT_TOKEN ? "✓ configured" : "✗ missing",
  chatId: TELEGRAM_CHAT_ID ? "✓ configured" : "✗ missing",
  actualChatId: TELEGRAM_CHAT_ID,
});

export async function sendTelegramMessage(message: string): Promise<boolean> {
  // If bot is not configured, skip sending
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.log("Telegram bot not configured, skipping notification");
    return false;
  }

  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    console.log("Sending Telegram message to:", TELEGRAM_CHAT_ID);
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error("Telegram API error:", data);
      return false;
    }

    console.log("Telegram message sent successfully!");
    return true;
  } catch (error) {
    console.error("Failed to send Telegram message:", error);
    return false;
  }
}

export function formatEnrollmentNotification(name: string, phone: string, course: string): string {
  return `
📚 <b>Yangi Kursl Yozilishi</b>

👤 <b>Ismi:</b> ${name}
📞 <b>Telefon:</b> ${phone}
🎓 <b>Kurs:</b> ${course}
⏰ <b>Vaqt:</b> ${new Date().toLocaleString("uz-UZ")}
  `.trim();
}
