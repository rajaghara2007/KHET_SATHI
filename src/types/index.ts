export type LanguageCode = 'en' | 'hi' | 'gu' | 'mr' | 'pa' | 'bn' | 'ta' | 'te';

export interface Crop {
  id: string;
  slug: string;
  names: {
    en: string;
    hi: string;
    gu: string;
    mr: string;
    pa?: string;
    bn?: string;
    ta?: string;
    te?: string;
  };
  icon: string;
  image?: string;
  category: 'cereal' | 'pulse' | 'oilseed' | 'commercial' | 'vegetable' | 'fruit';
}

export interface FarmerProfile {
  id: string;
  display_name: string;
  preferred_language: LanguageCode;
  phone?: string;
  state?: string;
  district?: string;
  village?: string;
  created_at: string;
}

export interface Farm {
  id: string;
  user_id: string;
  name: string;
  area_acres: number;
  location: string;
  crop_name?: string;
  growth_stage?: string;
  sowing_date?: string;
  expected_harvest?: string;
  status?: 'active' | 'harvested';
  created_at?: string;
}

export interface CaseMessage {
  id: string;
  case_id: string;
  role: 'farmer' | 'assistant';
  message: string;
  photo_paths: string[];
  structured_data?: AiGuidanceResponse;
  created_at: string;
}

export interface CropCase {
  id: string;
  user_id: string;
  crop_id: string;
  crop_name?: string;
  title: string;
  language: LanguageCode;
  status: 'needs_more_info' | 'answered' | 'escalated' | 'closed';
  created_at: string;
  updated_at: string;
  messages?: CaseMessage[];
}

export interface AiPossibleCause {
  cause: string;
  confidence: 'low' | 'medium' | 'high';
  confidence_percentage?: number;
  reasoning: string;
}

export interface AiSourceCitation {
  title: string;
  url?: string | null;
}

export interface AiGuidanceResponse {
  status: 'needs_more_info' | 'answered';
  language: LanguageCode;
  summary: string;
  observations: string[];
  possible_causes: AiPossibleCause[];
  follow_up_questions: string[];
  next_steps: string[];
  precautions: string[];
  sources: AiSourceCitation[];
  needs_expert: boolean;
  disclaimer: string;
}

export interface DamageReport {
  id: string;
  user_id: string;
  crop_id: string;
  crop_name?: string;
  damage_type: 'pest' | 'disease' | 'flood' | 'drought' | 'hail' | 'unseasonal_rain' | 'other';
  event_date: string;
  affected_area_acres: number;
  estimated_loss_inr: number;
  description: string;
  photo_paths: string[];
  status: 'draft' | 'final';
  created_at: string;
}

export interface ExpertRequest {
  id: string;
  user_id: string;
  case_id: string;
  farmer_note: string;
  status: 'pending' | 'in_review' | 'answered';
  created_at: string;
}
