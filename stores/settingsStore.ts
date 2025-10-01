import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SettingsState {
  hasCompletedOnboarding: boolean;
  currency: string;
  rpcUrl: string;
  enableNotifications: boolean;
  enableAnalytics: boolean;
  
  // Actions
  setOnboardingCompleted: (completed: boolean) => void;
  setCurrency: (currency: string) => void;
  setRpcUrl: (url: string) => void;
  setEnableNotifications: (enabled: boolean) => void;
  setEnableAnalytics: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      currency: 'USD',
      rpcUrl: process.env.EXPO_PUBLIC_SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
      enableNotifications: true,
      enableAnalytics: false,

      setOnboardingCompleted: (completed: boolean) => {
        set({ hasCompletedOnboarding: completed });
      },

      setCurrency: (currency: string) => {
        set({ currency });
      },

      setRpcUrl: (url: string) => {
        set({ rpcUrl: url });
      },

      setEnableNotifications: (enabled: boolean) => {
        set({ enableNotifications: enabled });
      },

      setEnableAnalytics: (enabled: boolean) => {
        set({ enableAnalytics: enabled });
      },
    }),
    {
      name: 'settings-storage',
    }
  )
);