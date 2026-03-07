# AkeFX Academy - Render.com ga Deploy Qilish

## 🚀 Deploy qilish bosqichlari

### 1. GitHub Repository tayyorlash

```bash
# .env faylni .gitignore ga qo'shgani tekshiring
# (allaqachon qo'shilgan bo'lsa, skip qiling)

# Git repository yaratish va push qilish
git add .
git commit -m "Setup for Render deployment"
git push -u origin main
```

### 2. Render.com da Web Service yaratish

1. [Render.com](https://render.com) ga kiring yoki ro'yxatdan o'ting
2. **Dashboard** -> **New +** -> **Web Service** tanlang
3. GitHub repository ni ulang va main branch tanlang
4. Quyidagi sozlamalarni kiriting:

**Build & Deploy Settings:**
```
Name: akefx-academy (yoki istalgan nom)
Runtime: Node
Build Command: npm install && npm run build
Start Command: npm start
```

### 3. Environment Variables Sozlash

Render Dashboard da **Environment** bo'limiga o'ting va quyidagilarni qo'shing:

#### Majburiy Variables:
```
NODE_ENV=production
SESSION_SECRET=<32+ character strong password - GENERATE NEW ONE>
DATABASE_URL=<your-database-connection-string>
```

#### Ixtiyoriy Variables:
```
TELEGRAM_BOT_TOKEN=<your-telegram-bot-token-if-needed>
TELEGRAM_CHAT_ID=<your-telegram-chat-id-if-needed>
```

### 4. Database Sozlash (Recommended: Neon)

#### Option A: Neon Database (RECOMMENDED)
1. [Neon.tech](https://neon.tech) ga kiring
2. Yangi project yarating
3. Connection string ni copy qiling (PostgreSQL format)
4. Render da `DATABASE_URL` environment variable ga joylashtiring
5. Pool Mode: `Session` ni tanlang

#### Option B: Render PostgreSQL
1. Render Dashboard da **New +** -> **PostgreSQL** tanlang
2. Database yarating (default sozlamalar yaxshi)
3. Internal Database URL ni copy qiling
4. Render Web Service da `DATABASE_URL` ga joylashtiring

### 5. SESSION_SECRET Yaratish

Strong secret key yaratish uchun:

```bash
# Terminal da istalgan birida:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# yoki Python:
python -c "import secrets; print(secrets.token_hex(32))"
```

Generate qilgan string ni Render da `SESSION_SECRET` o'rniga qo'ying.

### 6. Deploy qilish

1. Render web service ni **Deploy** tugmasi bilan deploy qiling
2. **Logs** bo'limidan deployment progress ni kuzating
3. Build muvaffaqiyatli bo'lgandan keyin, Render sizga URL beradi
4. URL ni clicking qilib test qiling

## ✅ Deployment Checklist

- [ ] GitHub repository yaratilgan va `.env` faylni `.gitignore` ga qo'shilgan
- [ ] `.env.example` fayli repository da mavjud
- [ ] `package.json` da `build` va `start` scripts bor
  - `"build": "npx tsx script/build.ts"`
  - `"start": "cross-env NODE_ENV=production node dist/index.cjs"`
- [ ] Database (Neon yoki Render PostgreSQL) yaratilgan
- [ ] `DATABASE_URL` to'g'ri format: `postgresql://user:pass@host/dbname`
- [ ] `SESSION_SECRET` 32+ character va STRONG
- [ ] Render Environment variables to'liq kiritilgan
- [ ] `npm run build` locally muvaffaq (test qiling)
- [ ] Git push qilindi
- [ ] Render Web Service Deploy qilindi
- [ ] Logs da hech qanday error yo'q
- [ ] Website URL ishlayotgan

## ⚠️ Deployment Error Handling

### "Build failed" yoki "Build Step Failed"

**Tekshirilish:**
```bash
# Local da build test qiling
npm install
npm run build

# Qandaydir error bo'lsa, uning line raqamini qara
```

**Umumiy Fixes:**
- `node_modules` va `dist` papkalarni o'chiring
- `npm install` qayta ishlating
- Node version: 18.0.0 yoki undan yuqori ekanini tekshiring

### "DATABASE_URL is not defined"

**Sabab:** Environment variable to'g'ri sozlanmagan yoki Render ga o'zgartirilmagan

**Yechim:**
1. Render Dashboard -> Environment bo'limiga o'ting
2. `DATABASE_URL` ni exact format bilan kiriting:
   ```
   postgresql://username:password@hostname:5432/dbname
   ```
3. **Save** va **Deploy** qiling (force deploy agar kerak bo'lsa)

### "Port already in use" yoki Server Error

**Sabab:** PORT environment variable noto'g'ri

**Yechim:**
- Render avtomatik PORT ni 10000 oralig'ida set qiladi
- `.env` faylda `PORT=3000` bo'lsa, bu local uchun, Render uchun emas
- Code da port `process.env.PORT` dan o'qilayotganini tekshiring ✓ (sizda to'g'ri)

### "Cannot find module 'dotenv/config'"

**Sabab:** `dotenv` o'rnatilmagan

**Yechim:** `package.json` da `dotenv` dependency ekanini tekshiring

## 🔧 Troubleshooting

**Deploy logs ko'rish:**
1. Render Dashboard
2. Web Service tanlang
3. **Logs** tab
4. Deploy logs ni o'qiy olasiz

**Database connection test:**
```bash
# Local da connection test qiling:
psql "postgresql://user:pass@host/dbname"
```

**Build qo'l bilan test:**
```bash
rm -rf node_modules dist
npm install
npm run build
npm start
```

## 📝 Environment Variables Reference

| Variable | Required | Example | Notes |
|----------|----------|---------|-------|
| `NODE_ENV` | ✓ | `production` | Render uchun `production` bo'lishi kerak |
| `DATABASE_URL` | ✓ | `postgresql://...` | PostgreSQL connection string |
| `SESSION_SECRET` | ✓ | `abc123...` | 32+ character strong key |
| `TELEGRAM_BOT_TOKEN` | ✗ | `123:ABC...` | Telegram integration uchun |
| `TELEGRAM_CHAT_ID` | ✗ | `123456789` | Telegram integration uchun |
| `PORT` | ✗ | Auto set by Render | Render avtomatik set qiladi |

## 🎯 Deploy qo'lga olandan keyin

1. Website functionalligini test qiling
2. Database query ishlaganini tekshiring
3. API endpoints test qiling (`/api/...`)
4. Form submissions test qiling
5. Error logs ni Render console da kuzating

## 💡 Performance Tips

- Neon Database: **Pool Mode** ni `Session` ga o'rnating
- Render: **Auto Deploy** ni **main** branch uchun yoqib qo'ying
- Database: Reqular backups oling

## 🆘 Agar Hali Muammo Bo'lsa

1. Render Logs ni to'liq o'qib chiqing (error line raqamini qara)
2. Local da `npm run build` va `npm start` test qiling
3. Database connection string ni qayta tekshiring
4. Environment variables ni qayta kiriting (typo yo'q ekanini)

---

**Version:** 1.0 | **Last Updated:** January 2026
