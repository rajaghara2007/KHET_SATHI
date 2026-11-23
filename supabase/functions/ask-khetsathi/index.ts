import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders } from '../_shared/cors.ts';
import { KHETSATHI_SYSTEM_PROMPT } from '../_shared/prompts.ts';

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
const GEMINI_MODEL = Deno.env.get('GEMINI_MODEL') || 'gemini-3.8-flash';

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { crop_name, language = 'en', question, photo_urls = [], follow_up_answers = [] } = body;

    if (!question && photo_urls.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Please provide either a symptom description or photograph.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({
          error: 'GEMINI_API_KEY is not configured on the Supabase Edge Function.',
          message: 'Please set the key via: supabase secrets set GEMINI_API_KEY=your_key'
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Build context
    const systemInstruction = KHETSATHI_SYSTEM_PROMPT.replace('{LANGUAGE}', language);

    const userPrompt = `
Farmer Crop: ${crop_name}
Language requested: ${language}
Farmer's Reported Issue: ${question}
Follow-up Answers provided by Farmer: ${JSON.stringify(follow_up_answers)}
Photographs attached: ${photo_urls.length} image reference(s).

Please evaluate this case and return a structured JSON response matching this schema:
{
  "status": "needs_more_info" | "answered",
  "language": "${language}",
  "summary": "Clear summary of the problem in ${language}",
  "observations": ["Visible symptom 1", "Visible symptom 2"],
  "possible_causes": [
    {
      "cause": "Name of disease/pest/deficiency",
      "confidence": "low" | "medium" | "high",
      "reasoning": "Why this cause is considered"
    }
  ],
  "follow_up_questions": ["Question 1", "Question 2"], // empty if answered
  "next_steps": ["Step 1", "Step 2"],
  "precautions": ["Precaution 1"],
  "sources": [{"title": "ICAR Advisory", "url": "https://icar.org.in"}],
  "needs_expert": boolean,
  "disclaimer": "Agricultural advisory disclaimer in ${language}"
}
`;

    // Multimodal parts
    const parts: any[] = [{ text: userPrompt }];

    // If signed photo URLs are passed, fetch and embed inline for Gemini multimodal vision
    for (const url of photo_urls.slice(0, 3)) {
      try {
        const imageRes = await fetch(url);
        if (imageRes.ok) {
          const arrayBuffer = await imageRes.arrayBuffer();
          const base64Data = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
          parts.push({
            inline_data: {
              mime_type: imageRes.headers.get('content-type') || 'image/jpeg',
              data: base64Data,
            },
          });
        }
      } catch (e) {
        console.warn('Could not fetch photo part:', url, e);
      }
    }

    // Call Google Gemini API
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    const geminiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          {
            role: 'user',
            parts: parts,
          },
        ],
        generation_config: {
          response_mime_type: 'application/json',
          temperature: 0.2,
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      throw new Error(`Gemini API error (${geminiRes.status}): ${errText}`);
    }

    const geminiData = await geminiRes.json();
    const rawContent = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawContent) {
      throw new Error('Gemini returned an empty response.');
    }

    const parsedJson = JSON.parse(rawContent);

    return new Response(JSON.stringify(parsedJson), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('ask-khetsathi function error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error processing agricultural inquiry.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
