import { describe, it, expect } from 'vitest';
import { AiGuidanceResponseSchema } from '../lib/schemas';

describe('AI Guidance Schema Validation (Zod)', () => {
  it('should validate a valid answered response from Gemini', () => {
    const validData = {
      status: 'answered',
      language: 'en',
      summary: 'Pink bollworm infestation visible on mid-stage cotton bolls.',
      observations: ['Punctured entry holes', 'Brown larval frass'],
      possible_causes: [
        {
          cause: 'Pink Bollworm (Pectinophora gossypiella)',
          confidence: 'high',
          reasoning: 'Holes match larval feeding cycles.',
        },
      ],
      follow_up_questions: [],
      next_steps: ['Install pheromone traps (5/acre)', 'Destroy rosetted flowers'],
      precautions: ['Wear gloves and mask', 'Avoid midday spraying'],
      sources: [{ title: 'CICR Cotton Advisory', url: 'https://cicr.icar.gov.in' }],
      needs_expert: false,
      disclaimer: 'AI-assisted guidance only. Consult your local KVK.',
    };

    const result = AiGuidanceResponseSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should validate follow-up questions when status is needs_more_info', () => {
    const followUpData = {
      status: 'needs_more_info',
      language: 'hi',
      summary: 'पत्तियों में पीलापन देखा गया है, अधिक विवरण आवश्यक है।',
      observations: ['पत्तियों के किनारों पर क्लोरोसिस'],
      possible_causes: [],
      follow_up_questions: [
        'फसल कितने दिन की है?',
        'क्या लक्षण केवल पुरानी पत्तियों पर हैं या नई पत्तियों पर भी?',
      ],
      next_steps: [],
      precautions: [],
      sources: [],
      needs_expert: false,
      disclaimer: 'यह AI सहायता प्राप्त सलाह है।',
    };

    const result = AiGuidanceResponseSchema.safeParse(followUpData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid response with missing disclaimer or incorrect status', () => {
    const invalidData = {
      status: 'random_status',
      language: 'en',
      summary: 'Incomplete data',
      possible_causes: [],
    };

    const result = AiGuidanceResponseSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
