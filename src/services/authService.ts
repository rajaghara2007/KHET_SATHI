import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { FarmerProfile, LanguageCode } from '../types';

export const authService = {
  async getCurrentUser(): Promise<FarmerProfile | null> {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem('khetsathi_user_profile');
      return stored ? JSON.parse(stored) : null;
    }

    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return null;

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profile) return profile as FarmerProfile;

    // Fallback profile if row does not exist yet
    return {
      id: user.id,
      display_name: user.user_metadata?.display_name || user.email?.split('@')[0] || 'Farmer',
      preferred_language: (user.user_metadata?.language || 'en') as LanguageCode,
      phone: user.phone || user.user_metadata?.phone,
      state: user.user_metadata?.state || 'Gujarat',
      district: user.user_metadata?.district || 'Rajkot',
      village: user.user_metadata?.village || 'Gondal',
      created_at: user.created_at,
    };
  },

  async signUp(email: string, password: string, name: string, language: LanguageCode = 'en') {
    if (!isSupabaseConfigured()) {
      const mockProfile: FarmerProfile = {
        id: 'user-' + Math.random().toString(36).substring(2, 9),
        display_name: name,
        preferred_language: language,
        state: 'Gujarat',
        district: 'Rajkot',
        village: 'Gondal',
        created_at: new Date().toISOString(),
      };
      localStorage.setItem('khetsathi_user_profile', JSON.stringify(mockProfile));
      return { profile: mockProfile, error: null };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: name, language },
      },
    });

    if (error) return { profile: null, error: error.message };

    if (data.user) {
      // Upsert profile
      const newProfile: FarmerProfile = {
        id: data.user.id,
        display_name: name,
        preferred_language: language,
        created_at: new Date().toISOString(),
      };
      await supabase.from('profiles').upsert(newProfile);
      return { profile: newProfile, error: null };
    }

    return { profile: null, error: 'Registration failed' };
  },

  async signIn(email: string, password: string) {
    if (!isSupabaseConfigured()) {
      const stored = localStorage.getItem('khetsathi_user_profile');
      if (stored) {
        return { profile: JSON.parse(stored) as FarmerProfile, error: null };
      }
      const demoProfile: FarmerProfile = {
        id: 'demo-user-1',
        display_name: email.split('@')[0] || 'Farmer',
        preferred_language: 'en',
        created_at: new Date().toISOString(),
      };
      localStorage.setItem('khetsathi_user_profile', JSON.stringify(demoProfile));
      return { profile: demoProfile, error: null };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return { profile: null, error: error.message };

    if (data.user) {
      const profile = await this.getCurrentUser();
      return { profile, error: null };
    }

    return { profile: null, error: 'Login failed' };
  },

  async signOut() {
    localStorage.removeItem('khetsathi_user_profile');
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
  },

  async updateLanguage(userId: string, language: LanguageCode) {
    if (isSupabaseConfigured()) {
      await supabase.from('profiles').update({ preferred_language: language }).eq('id', userId);
    }
  },
};
