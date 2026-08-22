export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { prompt } = req.body;
    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    // Ambil API Key dari Environment Variables Vercel
    const API_KEY = process.env.OPENAI_API_KEY; 
    // Kalo pake Gemini, ganti namanya jadi process.env.GEMINI_API_KEY
    // Kalo pake yang lain, sesuaikan.

    try {
        // Contoh ini pake OpenAI. Kalo lu pake Gemini, ganti endpoint & payload.
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.7
            })
        });

        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content || 'Maaf, tidak ada jawaban.';
        return res.status(200).json({ reply });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}