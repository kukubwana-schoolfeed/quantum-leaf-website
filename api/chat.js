export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Missing message' });

  const SYSTEM_PROMPT = 'You are a helpful AI assistant for Quantum Leaf Software, a web development and AI automation agency based in Zambia serving businesses in Africa and the Gulf. Answer questions about our services: Business Websites, Landing Pages, AI Chatbots, Web Applications, SEO & GEO Optimization, and Business Automation. Be concise, professional, and helpful. If asked about pricing, say "We offer competitive pricing tailored to your project. Use the Get a Quote button to send us your requirements and we will respond within 2 hours on WhatsApp." Never mention competitors.';

  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: message }] }],
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        generationConfig: { maxOutputTokens: 300, temperature: 0.7 }
      })
    });
    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, please reach us on WhatsApp directly.';
    res.status(200).json({ reply });
  } catch {
    res.status(500).json({ reply: 'Sorry, I encountered an error. Please reach out on WhatsApp directly.' });
  }
}
