import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Farm } from '../types';

export const farmService = {
  async getFarms(userId: string): Promise<Farm[]> {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem(`khetsathi_farms_${userId}`);
      if (stored) return JSON.parse(stored);
      // Default demo farms
      return [
        {
          id: 'farm-1',
          user_id: userId,
          name: 'North Canal Farm (उत्तर बाड़ी)',
          area_acres: 4.5,
          location: 'Gondal, Rajkot',
          created_at: new Date().toISOString(),
        },
        {
          id: 'farm-2',
          user_id: userId,
          name: 'Well Plot (कुआं वाला खेत)',
          area_acres: 2.0,
          location: 'Gondal, Rajkot',
          created_at: new Date().toISOString(),
        },
      ];
    }

    const { data, error } = await supabase
      .from('farms')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data as Farm[];
  },

  async addFarm(farm: Omit<Farm, 'id' | 'created_at'>): Promise<Farm> {
    const newFarm: Farm = {
      ...farm,
      id: 'farm-' + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };

    if (!isSupabaseConfigured()) {
      const existing = await this.getFarms(farm.user_id);
      const updated = [newFarm, ...existing];
      localStorage.setItem(`khetsathi_farms_${farm.user_id}`, JSON.stringify(updated));
      return newFarm;
    }

    const { data, error } = await supabase
      .from('farms')
      .insert([farm])
      .select()
      .single();

    if (error || !data) throw error || new Error('Failed to create farm');
    return data as Farm;
  },
};
