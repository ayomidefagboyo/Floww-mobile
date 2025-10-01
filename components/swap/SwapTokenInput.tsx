import React from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { Token } from '@/services/portfolioService';

interface SwapTokenInputProps {
  label: string;
  token: Token | null;
  amount: string;
  onTokenSelect: (token: Token) => void;
  onAmountChange: (amount: string) => void;
  readOnly?: boolean;
  showBalance?: boolean;
}

export function SwapTokenInput({
  label,
  token,
  amount,
  onTokenSelect,
  onAmountChange,
  readOnly = false,
  showBalance = false,
}: SwapTokenInputProps) {
  const { colors } = useTheme();

  return (
    <View className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
      <Text className="text-sm text-gray-500 dark:text-gray-400 mb-2">
        {label}
      </Text>
      
      <View className="flex-row items-center justify-between">
        <TextInput
          className="flex-1 text-2xl font-semibold text-gray-900 dark:text-white mr-4"
          placeholder="0.00"
          placeholderTextColor={colors.gray[400]}
          value={amount}
          onChangeText={onAmountChange}
          keyboardType="numeric"
          editable={!readOnly}
        />
        
        <Pressable
          onPress={() => {
            // Open token selection modal
          }}
          className="flex-row items-center bg-white dark:bg-gray-600 rounded-xl px-3 py-2"
        >
          {token ? (
            <>
              <View className="w-8 h-8 bg-primary-500 rounded-full items-center justify-center mr-2">
                <Text className="text-white font-bold text-xs">
                  {token.symbol.substring(0, 2)}
                </Text>
              </View>
              <Text className="text-base font-semibold text-gray-900 dark:text-white mr-1">
                {token.symbol}
              </Text>
            </>
          ) : (
            <Text className="text-base font-medium text-gray-500 dark:text-gray-400 mr-1">
              Select token
            </Text>
          )}
          <ChevronDown size={16} color={colors.gray[600]} />
        </Pressable>
      </View>
      
      {showBalance && token && (
        <Text className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          Balance: {token.balance.toFixed(4)} {token.symbol}
        </Text>
      )}
    </View>
  );
}