import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { useWalletStore } from '@/stores/walletStore';
import { useSettingsStore } from '@/stores/settingsStore';

export default function Index() {
  const { isConnected } = useWalletStore();
  const { hasCompletedOnboarding } = useSettingsStore();

  // Redirect based on app state
  if (!hasCompletedOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  if (!isConnected) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}