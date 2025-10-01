import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Wallet, Shield, Zap, TrendingUp } from 'lucide-react-native';
import { useWalletStore } from '@/stores/walletStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { useTheme } from '@/contexts/ThemeContext';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

export default function OnboardingScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { connect, isConnecting } = useWalletStore();
  const { setOnboardingCompleted } = useSettingsStore();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to Floww',
      subtitle: 'Your gateway to the Solana ecosystem',
      description: 'Trade, swap, and manage your crypto portfolio with confidence on the fastest blockchain.',
      icon: <Zap size={48} color={colors.primary[500]} />,
    },
    {
      title: 'Secure & Private',
      subtitle: 'Your keys, your crypto',
      description: 'We never store your private keys. All transactions are signed securely on your device.',
      icon: <Shield size={48} color={colors.success[500]} />,
    },
    {
      title: 'Best Rates',
      subtitle: 'Powered by Jupiter',
      description: 'Get the best swap rates with our integrated Jupiter aggregator and real-time market data.',
      icon: <TrendingUp size={48} color={colors.secondary[500]} />,
    },
  ];

  const handleConnect = async () => {
    try {
      await connect();
      setOnboardingCompleted(true);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert(
        'Connection Failed',
        'Unable to connect to your wallet. Please make sure you have a Solana wallet installed.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="flex-1 justify-center px-6 py-12">
        {/* Progress Indicators */}
        <View className="flex-row justify-center mb-12">
          {steps.map((_, index) => (
            <View
              key={index}
              className={`h-2 w-8 rounded-full mx-1 ${
                index === currentStep
                  ? 'bg-primary-500'
                  : index < currentStep
                  ? 'bg-primary-300'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`}
            />
          ))}
        </View>

        {/* Content */}
        <View className="items-center mb-12">
          <View className="mb-8">
            {currentStepData.icon}
          </View>
          
          <Text className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-4">
            {currentStepData.title}
          </Text>
          
          <Text className="text-xl text-primary-500 text-center mb-6">
            {currentStepData.subtitle}
          </Text>
          
          <Text className="text-gray-600 dark:text-gray-300 text-center text-lg leading-relaxed max-w-sm">
            {currentStepData.description}
          </Text>
        </View>

        {/* Navigation */}
        <View className="space-y-4">
          {isLastStep ? (
            <View className="space-y-4">
              <PrimaryButton
                title="Connect Wallet"
                icon={<Wallet size={20} color="white" />}
                onPress={handleConnect}
                loading={isConnecting}
                size="large"
              />
              
              <Text className="text-sm text-gray-500 dark:text-gray-400 text-center">
                By connecting, you agree to our Terms of Service and Privacy Policy
              </Text>
            </View>
          ) : (
            <PrimaryButton
              title="Next"
              onPress={handleNext}
              size="large"
            />
          )}
          
          {currentStep > 0 && (
            <PrimaryButton
              title="Previous"
              onPress={handlePrevious}
              variant="outline"
              size="large"
            />
          )}
        </View>

        {/* Skip Option */}
        {!isLastStep && (
          <View className="items-center mt-8">
            <Pressable onPress={() => setCurrentStep(steps.length - 1)}>
              <Text className="text-gray-500 dark:text-gray-400">
                Skip intro
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </ScrollView>
  );
}