# SonicZone — Premium quloqchinlar do‘koni

SonicZone — HTML, CSS va Vanilla JavaScript asosida yaratilgan, 38 ta siz yuborgan original mahsulot rasmi bilan ishlaydigan internet-do‘kon. Telegram buyurtma API Vercel Serverless Function orqali ishlaydi.

## Papkalar

```text
SonicZone/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── language.js
│   └── main.js
├── images/                 # Siz yuborgan 38 ta rasm (WebP)
├── api/
│   └── order.js            # Telegram buyurtma backend
├── .env.example
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

## Lokal ko‘rish

1. ZIP faylni kompyuterga yuklab oling va arxivdan chiqaring.
2. `SonicZone` papkasini VS Code’da oching.
3. `index.html` faylini Live Server orqali ishga tushiring.
4. Frontend katalog, qidiruv, filtr, til, tun-kun rejimi va savatcha bilan ishlaydi.

**Eslatma:** Telegram buyurtma yuborish uchun loyiha Vercel’da deploy qilingan va Environment Variables sozlangan bo‘lishi kerak. Live Server’da `/api/order` endpoint mavjud bo‘lmaydi.

## Telegram bot yaratish

1. Telegram’da rasmiy `@BotFather` hisobini oching.
2. `/newbot` yuboring va bot nomi hamda username tanlang.
3. BotFather bergan tokenni xavfsiz joyda saqlang. Uni hech kimga yubormang.
4. Yangi bot bilan chatni ochib, `/start` yuboring.
5. Chat ID olish uchun brauzerda quyidagi manzilni oching (TOKEN o‘rniga tokeningizni qo‘ying):
   `https://api.telegram.org/botTOKEN/getUpdates`
6. Javob ichidagi `message.chat.id` qiymati — shaxsiy chat ID. Guruhga yuborish kerak bo‘lsa, botni guruhga qo‘shing, guruhda xabar yuboring va `getUpdates` javobidagi guruh `chat.id` qiymatini oling. Guruh ID odatda manfiy bo‘ladi.

Token maxfiy hisoblanadi. Uni skrinshot, GitHub yoki frontend kodida oshkor qilmang.

## GitHub’ga yuklash

1. GitHub’da yangi repository yarating (masalan, `soniczone-store`).
2. ZIP’dan chiqarilgan `SonicZone` ichidagi fayllarni repository’ga yuklang yoki Git orqali push qiling.
3. `.env` faylini yuklamang. `.gitignore` uni himoya qiladi. `.env.example` faqat namuna.

Git orqali:

```bash
git init
git add .
git commit -m "Create SonicZone store"
git branch -M main
git remote add origin https://github.com/USERNAME/soniczone-store.git
git push -u origin main
```

`USERNAME` va repository manzilini o‘zingiznikiga almashtiring.

## Vercel’ga deploy qilish

1. https://vercel.com saytiga kiring.
2. GitHub orqali tizimga kiring.
3. **Add New → Project** ni tanlang.
4. `soniczone-store` repository’ni import qiling.
5. Framework preset sifatida **Other** yoki **No Framework** tanlang. Build command talab qilinmaydi.
6. **Environment Variables** bo‘limiga quyidagilarni kiriting:

| Name | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | BotFather bergan maxfiy token |
| `TELEGRAM_CHAT_ID` | Telegram chat ID |

7. **Deploy** tugmasini bosing.
8. Keyinchalik Environment Variables’ni o‘zgartirsangiz, yangi **Redeploy** qiling.

`.env.example` fayli faqat namuna. Haqiqiy qiymatlarni Vercel Project Settings → Environment Variables ichiga kiriting.

## Buyurtma qanday ishlaydi?

- Brauzer savatchadagi mahsulot ID va miqdorlarini `/api/order` manziliga POST qiladi.
- Backend mahsulot ID, miqdor, ism, telefon va manzilni tekshiradi.
- Narxlar serverdagi mahsulot ro‘yxatidan qayta hisoblanadi; brauzer yuborgan narxga ishonilmaydi.
- Backend Telegram Bot API orqali tartibli xabar yuboradi.
- BOT TOKEN frontend JavaScript’ga kiritilmagan.

## Qaysi faylni tahrirlash kerak?

- Mahsulot nomi, narxi, tavsifi va rasmi: `js/products.js`.
- Dizayn: `css/style.css`.
- Telefon/planshet moslashuvi: `css/responsive.css`.
- Interaktiv funksiyalar, savatcha va buyurtma formasi: `js/main.js`.
- Tarjimalar: `js/language.js`.
- Telegram xabar formati va server tekshiruvlari: `api/order.js`.
- Bot token va Chat ID: faqat Vercel Environment Variables.

## Muhim eslatmalar

- Saytdagi mahsulot nomlari, tavsiflar va narxlar demo katalog uchun yaratilgan; sotuvdan oldin haqiqiy mahsulot va narxlaringizga moslang.
- Rasmga qarab Bluetooth versiyasi, batareya davomiyligi yoki ANC kabi texnik xususiyatlar aniqlanmaydi. Shu sababli bunday ma’lumotlar tasdiqlangan fakt sifatida ko‘rsatilmaydi.
- Ro‘yxatdan o‘tish oynasi demo validatsiya. U foydalanuvchi akkauntini yaratmaydi, parolni saqlamaydi va autentifikatsiya backend’i emas.
- To‘lov provayderi ulanmagan. To‘lov usuli buyurtma xabarida tanlov sifatida yuboriladi.
- Production’da spam va suiiste’molni kamaytirish uchun rate limiting, CAPTCHA va server log monitoring qo‘shish tavsiya etiladi.
