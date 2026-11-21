import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { CropCase, CaseMessage, AiGuidanceResponse, LanguageCode } from '../types';

export const caseService = {
  async getCases(userId: string): Promise<CropCase[]> {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem(`khetsathi_cases_${userId}`);
      if (stored) return JSON.parse(stored);
      return [
        {
          id: 'demo-case-1',
          user_id: userId,
          crop_id: 'crop-cotton',
          crop_name: 'Cotton (कपास)',
          title: 'Pink Bollworm damage in developing bolls',
          language: 'en',
          status: 'answered',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: 'demo-case-2',
          user_id: userId,
          crop_id: 'crop-soybean',
          crop_name: 'Soybean (सोयाबीन)',
          title: 'Leaf curling and yellow mosaic virus spotting',
          language: 'hi',
          status: 'needs_more_info',
          created_at: new Date(Date.now() - 86400000).toISOString(),
          updated_at: new Date(Date.now() - 86400000).toISOString(),
        },
      ];
    }

    const { data, error } = await supabase
      .from('cases')
      .select('*, crops(slug, names)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((item: any) => ({
      ...item,
      crop_name: item.crops?.names?.en || item.crop_id,
    })) as CropCase[];
  },

  async createCase(
    userId: string,
    cropId: string,
    title: string,
    language: LanguageCode,
    initialQuestion: string,
    photoPaths: string[] = []
  ): Promise<CropCase> {
    const newCase: CropCase = {
      id: 'case-' + Math.random().toString(36).substring(2, 9),
      user_id: userId,
      crop_id: cropId,
      title,
      language,
      status: 'needs_more_info',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (!isSupabaseConfigured()) {
      const existing = await this.getCases(userId);
      localStorage.setItem(`khetsathi_cases_${userId}`, JSON.stringify([newCase, ...existing]));

      // Save initial message
      const initialMsg: CaseMessage = {
        id: 'msg-1',
        case_id: newCase.id,
        role: 'farmer',
        message: initialQuestion,
        photo_paths: photoPaths,
        created_at: new Date().toISOString(),
      };
      localStorage.setItem(`khetsathi_msgs_${newCase.id}`, JSON.stringify([initialMsg]));
      return newCase;
    }

    const { data, error } = await supabase
      .from('cases')
      .insert([
        {
          user_id: userId,
          crop_id: cropId,
          title,
          language,
          status: 'needs_more_info',
        },
      ])
      .select()
      .single();

    if (error || !data) throw error || new Error('Failed to create case');

    // Insert farmer's initial message
    await supabase.from('case_messages').insert([
      {
        case_id: data.id,
        role: 'farmer',
        message: initialQuestion,
        photo_paths: photoPaths,
      },
    ]);

    return data as CropCase;
  },

  async saveAssistantResponse(caseId: string, guidance: AiGuidanceResponse) {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem(`khetsathi_msgs_${caseId}`) || '[]';
      const msgs: CaseMessage[] = JSON.parse(stored);
      msgs.push({
        id: 'msg-' + Math.random().toString(36).substring(2, 9),
        case_id: caseId,
        role: 'assistant',
        message: guidance.summary,
        photo_paths: [],
        structured_data: guidance,
        created_at: new Date().toISOString(),
      });
      localStorage.setItem(`khetsathi_msgs_${caseId}`, JSON.stringify(msgs));
      return;
    }

    await supabase.from('case_messages').insert([
      {
        case_id: caseId,
        role: 'assistant',
        message: guidance.summary,
        structured_data: guidance,
      },
    ]);

    await supabase
      .from('cases')
      .update({ status: guidance.status, updated_at: new Date().toISOString() })
      .eq('id', caseId);
  },
};
