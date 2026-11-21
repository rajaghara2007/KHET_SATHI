import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { ExpertRequest } from '../types';

export const expertService = {
  async getExpertRequests(userId: string): Promise<ExpertRequest[]> {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem(`khetsathi_expert_${userId}`);
      if (stored) return JSON.parse(stored);
      return [];
    }

    const { data, error } = await supabase
      .from('expert_requests')
      .select('*, cases(title, crop_id)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data as ExpertRequest[];
  },

  async submitExpertRequest(userId: string, caseId: string, farmerNote: string): Promise<ExpertRequest> {
    const newReq: ExpertRequest = {
      id: 'req-' + Math.random().toString(36).substring(2, 9),
      user_id: userId,
      case_id: caseId,
      farmer_note: farmerNote,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    if (!isSupabaseConfigured()) {
      const existing = await this.getExpertRequests(userId);
      localStorage.setItem(`khetsathi_expert_${userId}`, JSON.stringify([newReq, ...existing]));
      return newReq;
    }

    const { data, error } = await supabase
      .from('expert_requests')
      .insert([
        {
          user_id: userId,
          case_id: caseId,
          farmer_note: farmerNote,
          status: 'pending',
        },
      ])
      .select()
      .single();

    if (error || !data) throw error || new Error('Failed to submit expert request');
    return data as ExpertRequest;
  },
};
