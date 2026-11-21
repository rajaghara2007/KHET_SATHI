import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { DamageReport } from '../types';

export const damageService = {
  async getDamageReports(userId: string): Promise<DamageReport[]> {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem(`khetsathi_damage_${userId}`);
      if (stored) return JSON.parse(stored);
      return [
        {
          id: 'dmg-report-001',
          user_id: userId,
          crop_id: 'crop-cotton',
          crop_name: 'Cotton (कपास)',
          damage_type: 'pest',
          event_date: new Date().toISOString().split('T')[0] || '',
          affected_area_acres: 2.5,
          estimated_loss_inr: 45000,
          description: 'Unseasonal heavy rainfall followed by severe pink bollworm pest infestation damaged opening cotton bolls.',
          photo_paths: ['evidence-1.jpg', 'evidence-2.jpg'],
          status: 'final',
          created_at: new Date().toISOString(),
        },
      ];
    }

    const { data, error } = await supabase
      .from('damage_reports')
      .select('*, crops(names)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((d: any) => ({
      ...d,
      crop_name: d.crops?.names?.en || d.crop_id,
    })) as DamageReport[];
  },

  async createDamageReport(report: Omit<DamageReport, 'id' | 'created_at'>): Promise<DamageReport> {
    const newReport: DamageReport = {
      ...report,
      id: 'dmg-' + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };

    if (!isSupabaseConfigured()) {
      const existing = await this.getDamageReports(report.user_id);
      localStorage.setItem(`khetsathi_damage_${report.user_id}`, JSON.stringify([newReport, ...existing]));
      return newReport;
    }

    const { data, error } = await supabase
      .from('damage_reports')
      .insert([report])
      .select()
      .single();

    if (error || !data) throw error || new Error('Failed to record damage report');
    return data as DamageReport;
  },
};
