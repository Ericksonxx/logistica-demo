// /api/lead-to-zapier.js
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  try {
    // Read raw body (Vercel Node)
    let raw = "";
    for await (const chunk of req) raw += chunk;
    const data = JSON.parse(raw || "{}");

    const { name, email, company, message, source = "logistica-demo" } = data;
    if (!name || !email || !company) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const zapUrl = process.env.ZAPIER_WEBHOOK_URL;
    if (!zapUrl) return res.status(500).json({ error: "Missing ZAPIER_WEBHOOK_URL" });

    const out = await fetch(zapUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, company, message, source }),
    });

    const text = await out.text();
    if (!out.ok) {
      console.error("Zapier error:", out.status, text);
      return res.status(502).json({ error: "Zapier failed", detail: text });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({ error: "Server error", detail: String(err?.message || err) });
  }
}
