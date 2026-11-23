import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const geminiApiKey = env.GEMINI_API_KEY || '';
  const geminiModel = env.GEMINI_MODEL || 'gemini-3.8-flash';

  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
        manifest: {
          name: 'KhetSathi - Kisan AI Sahayak',
          short_name: 'KhetSathi',
          description: 'AI-powered multilingual agricultural assistant for Indian farmers',
          theme_color: '#15803d',
          background_color: '#f8fafc',
          display: 'standalone',
          orientation: 'portrait',
        },
      }),
      {
        name: 'gemini-dev-proxy',
        configureServer(server) {
          server.middlewares.use('/api/ask-khetsathi', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405;
              return res.end('Method Not Allowed');
            }

            let bodyStr = '';
            req.on('data', (chunk) => {
              bodyStr += chunk;
            });

            req.on('end', async () => {
              try {
                const body = JSON.parse(bodyStr);
                const { crop_name, language = 'en', question, photo_urls = [], follow_up_answers = [] } = body;

                const systemInstruction = `
You are KhetSathi, a careful and empathetic agricultural assistant for Indian farmers.
Always respond in the farmer's language: ${language}. Use simple, everyday words.
Describe visible observations. Never claim certainty from photos alone.
Never invent chemical dosages. Recommend consulting local KVK officers for spray volumes.
If symptoms or stages are unclear, set status: "needs_more_info" and ask 1 to 3 simple follow-up questions.
Otherwise set status: "answered".
Return strictly valid JSON matching this schema:
{
  "status": "needs_more_info" | "answered",
  "language": "${language}",
  "summary": "Clear summary in ${language}",
  "observations": ["Observation 1", "Observation 2"],
  "possible_causes": [{"cause": "string", "confidence": "low"|"medium"|"high", "reasoning": "string"}],
  "follow_up_questions": ["Question 1"],
  "next_steps": ["Step 1", "Step 2"],
  "precautions": ["Precaution 1"],
  "sources": [{"title": "ICAR Extension Guidelines", "url": "https://icar.org.in"}],
  "needs_expert": false,
  "disclaimer": "Agricultural advisory disclaimer in ${language}"
}
`;

                const prompt = `
Crop: ${crop_name}
Language: ${language}
Farmer Problem: ${question}
Follow-up answers: ${JSON.stringify(follow_up_answers)}
Photos attached: ${photo_urls.length}
`;

                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiApiKey}`;

                const geminiRes = await fetch(apiUrl, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    system_instruction: { parts: [{ text: systemInstruction }] },
                    contents: [{ role: 'user', parts: [{ text: prompt }] }],
                    generation_config: {
                      response_mime_type: 'application/json',
                      temperature: 0.2,
                    },
                  }),
                });

                if (!geminiRes.ok) {
                  const errorText = await geminiRes.text();
                  res.statusCode = geminiRes.status;
                  res.setHeader('Content-Type', 'application/json');
                  return res.end(JSON.stringify({ error: errorText }));
                }

                const result = (await geminiRes.json()) as any;
                const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(text || JSON.stringify({ error: 'Empty response' }));
              } catch (err: any) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: err.message }));
              }
            });
          });
        },
      },
    ],
    server: {
      port: 3000,
      host: true,
    },
  };
});
