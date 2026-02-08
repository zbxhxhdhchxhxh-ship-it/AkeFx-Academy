# Telegram Bot Sozlamasi

Yangi oquvchi kursga yozilganda Telegram guruhiga xabar yuborish uchun quyidagi amallarni bajaring:

## 1. Telegram Bot Yaratish

1. **BotFather** ga murojaat qiling:
   - Telegramda `@BotFather` ni qidiring
   - `/start` buyrug'ini yuboring
   - `/newbot` buyrug'ini yuboring
   - Bot uchun nom belgilang (masalan: `AkeFx Academy Bot`)
   - Bot uchun username belgilang (masalan: `akefx_academy_bot`)
   - BotFather sizga **API Token** beradi (masalan: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`)

## 2. Guruh Yaratish va Bot Qo'shish

1. Telegramda yangi **private guruh** yaratush
2. Bot-ni guruhga admin sifatida qo'shish
3. Guruh **Chat ID** ni olish:
   - Guruhga quyidagi bot qo'shish: `@userinfobot`
   - `/start` yuboring
   - Chat ID ni copy qiling (masalan: `-1001234567890`)

## 3. Environment Variables Sozlash

`.env` faylini quyidagicha update qiling:

```
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
TELEGRAM_CHAT_ID=-1001234567890
```

## 4. Xabarnomalar

Yangi oquvchi kursga yozilganda:
- ✅ Oquvchining nomi
- ✅ Telefon raqami
- ✅ Kursning nomi
- ✅ Yozilgan vaqti

Xabar Telegramda quyidagicha ko'rinadi:

```
📚 Yangi Kursl Yozilishi

👤 Ismi: Ali Qo'qonov
📞 Telefon: +998901234567
🎓 Kurs: Frontend Development
⏰ Vaqt: 07.02.2026, 14:30
```

## Troubleshooting

Agar xabar yuborilmasa:
1. Bot tokeni to'g'ri ekanini tekshiring
2. Chat ID to'g'ri ekanini tekshiring
3. Bot guruhga admin sifatida qo'shilganini tekshiring
4. Server logsni tekshiring
