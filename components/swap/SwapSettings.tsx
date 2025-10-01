import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  TextInput,
} from 'react-native';
import { X } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useSwapStore } from '@/stores/swapStore';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

interface SwapSettingsProps {
  visible: boolean;
  onClose: () => void;
}

export function SwapSettings({ visible, onClose }: SwapSettingsProps) {
  const { colors } = useTheme();
  const { slippage, setSlippage } = useSwapStore();
  const [customSlippage, setCustomSlippage] = useState('');

  const presetSlippages = [0.1, 0.5, 1.0];

  const handleSlippageSelect = (value: number) => {
    setSlippage(value);
    setCustomSlippage('');
  };

  const handleCustomSlippage = (value: string) => {
    setCustomSlippage(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0 && numValue <= 50) {
      setSlippage(numValue);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-white dark:bg-gray-900">
        {/* Header */}
        <View className="flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <Text className="text-xl font-bold text-gray-900 dark:text-white">
            Swap Settings
          </Text>
          <Pressable onPress={onClose}>
            <X size={24} color={colors.gray[600]} />
          </Pressable>
        </View>

        <View className="p-4">
          {/* Slippage Tolerance */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Slippage Tolerance
            </Text>
            <Text className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Your transaction will revert if the price changes unfavorably by more than this percentage.
            </Text>
            
            {/* Preset Slippage Options */}
            <View className="flex-row space-x-2 mb-4">
              {presetSlippages.map((preset) => (
                <Pressable
                  key={preset}
                  onPress={() => handleSlippageSelect(preset)}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 ${
                    slippage === preset && !customSlippage
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <Text
                    className={`text-center font-medium ${
                      slippage === preset && !customSlippage
                        ? 'text-primary-500'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {preset}%
                  </Text>
                </Pressable>
              ))}
            </View>
            
            {/* Custom Slippage Input */}
            <View className="flex-row items-center">
              <TextInput
                className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-900 dark:text-white"
                placeholder="Custom"
                placeholderTextColor={colors.gray[400]}
                value={customSlippage}
                onChangeText={handleCustomSlippage}
                keyboardType="numeric"
              />
              <Text className="ml-2 text-gray-500 dark:text-gray-400">%</Text>
            </View>
            
            {customSlippage && parseFloat(customSlippage) > 5 && (
              <Text className="text-warning-500 text-sm mt-2">
                High slippage tolerance may result in poor rates
              </Text>
            )}
          </View>

          {/* Current Settings Display */}
          <View className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Current Settings
            </Text>
            <Text className="text-base text-gray-900 dark:text-white">
              Slippage: {slippage}%
            </Text>
          </View>

          {/* Save Button */}
          <PrimaryButton
            title="Save Settings"
            onPress={onClose}
          />
        </View>
      </View>
    </Modal>
  );
}