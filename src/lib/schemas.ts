import { z } from 'zod';

export const PossibleCauseSchema = z.object({
  cause: z.string().min(1),
  confidence: z.enum(['low', 'medium', 'high']),
  reasoning: z.string().min(1),
});

export const SourceCitationSchema = z.object({
  title: z.string().min(1),
  url: z.string().nullable().optional(),
});

export const AiGuidanceResponseSchema = z.object({
  status: z.enum(['needs_more_info', 'answered']),
  language: z.enum(['en', 'hi', 'gu', 'mr', 'pa', 'bn', 'ta', 'te']),
  summary: z.string().min(1),
  observations: z.array(z.string()).default([]),
  possible_causes: z.array(PossibleCauseSchema),
  follow_up_questions: z.array(z.string()).default([]),
  next_steps: z.array(z.string()).default([]),
  precautions: z.array(z.string()).default([]),
  sources: z.array(SourceCitationSchema).default([]),
  needs_expert: z.boolean().default(false),
  disclaimer: z.string().min(1),
});

export type AiGuidanceResponseValidated = z.infer<typeof AiGuidanceResponseSchema>;
