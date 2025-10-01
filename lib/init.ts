/**
 * Application initialization logic
 */
import * as SplashScreen from 'expo-splash-screen';
import { Platform } from 'react-native';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export async function initializeApp() {
  try {
    // Initialize any required services here
    
    // For React Native polyfills
    if (Platform.OS !== 'web') {
      require('react-native-url-polyfill/auto');
    }
    
    // Hide splash screen once initialization is complete
    await SplashScreen.hideAsync();
  } catch (error) {
    console.error('App initialization error:', error);
    // Hide splash screen even if there's an error
    await SplashScreen.hideAsync();
  }
}