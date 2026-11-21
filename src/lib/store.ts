import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LanguageCode, Crop, FarmerProfile } from '../types';

interface AppState {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  selectedCrop: Crop | null;
  setSelectedCrop: (crop: Crop | null) => void;
  userProfile: FarmerProfile | null;
  setUserProfile: (profile: FarmerProfile | null) => void;
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  isLangModalOpen: boolean;
  setIsLangModalOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => set({ language }),
      selectedCrop: null,
      setSelectedCrop: (selectedCrop) => set({ selectedCrop }),
      userProfile: null,
      setUserProfile: (userProfile) => set({ userProfile }),
      isOnline: navigator.onLine,
      setIsOnline: (isOnline) => set({ isOnline }),
      isLangModalOpen: false,
      setIsLangModalOpen: (isLangModalOpen) => set({ isLangModalOpen }),
    }),
    {
      name: 'khetsathi-app-storage',
      partialize: (state) => ({
        language: state.language,
        selectedCrop: state.selectedCrop,
        userProfile: state.userProfile,
      }),
    }
  )
);
