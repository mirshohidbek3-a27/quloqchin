const PRODUCTS = {"1": {"name": "Raptor GX-01", "price": 389000}, "2": {"name": "AeroStrike Pro", "price": 459000}, "3": {"name": "PinkCloud Kids", "price": 219000}, "4": {"name": "QuietWave Studio", "price": 529000}, "5": {"name": "NeonCore X5", "price": 499000}, "6": {"name": "DuoTone Comfort", "price": 349000}, "7": {"name": "Bassline Pro", "price": 579000}, "8": {"name": "PulsePods Mini", "price": 299000}, "9": {"name": "StudioArc Classic", "price": 329000}, "10": {"name": "NovaBuds S", "price": 279000}, "11": {"name": "EchoPods Lite", "price": 249000}, "12": {"name": "PureFit White", "price": 259000}, "13": {"name": "RGB Phantom", "price": 489000}, "14": {"name": "Hoco Black Edition", "price": 399000}, "15": {"name": "ForestBeat", "price": 319000}, "16": {"name": "CloudWhite ANC", "price": 449000}, "17": {"name": "Vortex Gaming RGB", "price": 519000}, "18": {"name": "SonicBuds Pro", "price": 369000}, "19": {"name": "CandyMic Junior", "price": 239000}, "20": {"name": "ShadowPlay 7.1", "price": 429000}, "21": {"name": "HyperX Style Core", "price": 479000}, "22": {"name": "StealthBuds Case", "price": 289000}, "23": {"name": "UrbanFold Wireless", "price": 359000}, "24": {"name": "DeepBass 2.0", "price": 549000}, "25": {"name": "SilverTone Pods", "price": 339000}, "26": {"name": "MonoArc Minimal", "price": 599000}, "27": {"name": "RetroWire Duo", "price": 89000}, "28": {"name": "Graphite ANC", "price": 629000}, "29": {"name": "AirLoop Open-Ear", "price": 419000}, "30": {"name": "StreetBeat Retro", "price": 149000}, "31": {"name": "KittyGlow RGB", "price": 379000}, "32": {"name": "MetalCase Buds", "price": 309000}, "33": {"name": "OrangeRush Sport", "price": 279000}, "34": {"name": "Classic Leather Pro", "price": 459000}, "35": {"name": "Midnight Over-Ear", "price": 499000}, "36": {"name": "LuxePods Metallic", "price": 389000}, "37": {"name": "Titan RGB Commander", "price": 569000}, "38": {"name": "SonicMax Wireless", "price": 619000}};
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) return res.status(503).json({ error: "Telegram bot is not configured" });
    const body = req.body || {};
    const customer = body.customer || {};
    const name = String(customer.name || "").trim().slice(0, 100);
    const phone = String(customer.phone || "").trim().slice(0, 40);
    const address = String(customer.address || "").trim().slice(0, 300);
    const payment = String(body.payment || "Naqd pul").slice(0, 50);
    const note = String(body.note || "").trim().slice(0, 500);
    if (name.length < 3 || phone.length < 7 || address.length < 5) return res.status(400).json({ error: "Please provide valid customer details" });
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) return res.status(400).json({ error: "Invalid order items" });
    const items = [];
    let total = 0;
    for (const row of body.items) {
      const id = String(row.id);
      const product = PRODUCTS[id];
      const quantity = Number(row.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) return res.status(400).json({ error: "Invalid product or quantity" });
      const lineTotal = product.price * quantity;
      total += lineTotal;
      items.push({ ...product, quantity, lineTotal });
    }
    if (total > 100000000) return res.status(400).json({ error: "Order total is too high" });
    const date = new Intl.DateTimeFormat("uz-UZ", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tashkent" }).format(new Date());
    const lines = [
      "<b>🛍 YANGI BUYURTMA — SONICZONE</b>",
      "",
      `👤 <b>Mijoz:</b> ${escapeHtml(name)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      `📍 <b>Manzil:</b> ${escapeHtml(address)}`,
      "",
      "🎧 <b>BUYURTMA MAHSULOTLARI:</b>",
      ...items.map((item, i) => `${i + 1}. ${escapeHtml(item.name)}\n   Miqdori: ${item.quantity} dona\n   Narxi: ${item.lineTotal.toLocaleString("uz-UZ")} so‘m`),
      "",
      `💰 <b>UMUMIY SUMMA:</b> ${total.toLocaleString("uz-UZ")} so‘m`,
      `💳 <b>To‘lov usuli:</b> ${escapeHtml(payment)}`,
      `📝 <b>Izoh:</b> ${escapeHtml(note || "—")}`,
      `🕒 <b>Sana:</b> ${escapeHtml(date)}`
    ];
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n"), parse_mode: "HTML", disable_web_page_preview: true })
    });
    const telegramData = await telegramResponse.json();
    if (!telegramResponse.ok || !telegramData.ok) {
      console.error("Telegram delivery failed", telegramData.description || telegramResponse.status);
      return res.status(502).json({ error: "Telegram delivery failed" });
    }
    return res.status(200).json({ ok: true, orderId: telegramData.result?.message_id || null });
  } catch (error) {
    console.error("Order API error", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
