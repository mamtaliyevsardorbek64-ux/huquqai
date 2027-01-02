export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Faqat POST so‘rovi.' });
  const message = String(req.body?.message || '').trim();
  if (!message || message.length > 1500) return res.status(400).json({ error: 'Savol 1–1500 belgi bo‘lishi kerak.' });
  const safe = message
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/\+?998[\s()-]*\d{2}[\s()-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/g, '[telefon]')
    .replace(/\b(?:\d{4}[\s-]?){3}\d{4}\b/g, '[karta]')
    .replace(/\b\d{14}\b/g, '[JSHSHIR]')
    .replace(/\b[A-Za-z]{2}\s?\d{7}\b/g, '[pasport]');
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'AI yordamchi hali sozlanmagan.' });
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: 'Sen O‘zbekiston qonunchiligi bo‘yicha huquqiy yordamchisan. O‘zbek tilida aniq va qisqa javob ber. Modda yoki qonunga ishonching komil bo‘lmasa, ochiq ayt.' }] },
        contents: [{ role: 'user', parts: [{ text: safe }] }]
      })
    });
    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      console.error(data?.error?.message);
      return res.status(502).json({ error: 'Javob olinmadi. Birozdan keyin urinib ko‘ring.' });
    }
    return res.status(200).json({ reply });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'AI xizmatiga ulanib bo‘lmadi.' });
  }
}
