import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { TrendingUp, TrendingDown } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { MarketToken } from '@/services/marketService';
import { formatCurrency, formatPercent } from '@/lib/utils';

interface TokenRowProps {
  token: MarketToken;
  onPress: () => void;
  isLast?: boolean;
}

export function TokenRow({ token, onPress, isLast = false }: TokenRowProps) {
  const { colors } = useTheme();
  const isPositive = token.change24h >= 0;

  return (
    <Pressable
      onPress={onPress}
      className={`px-4 py-4 ${!isLast ? 'border-b border-gray-100 dark:border-gray-700' : ''}`}
    >
      <View className="flex-row items-center">
        <View className="w-10 h-10 bg-primary-500 rounded-full items-center justify-center mr-3">
          <Text className="text-white font-bold text-sm">
            {token.symbol.substring(0, 2)}
          </Text>
        </View>
        
        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            {token.symbol}
          </Text>
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            {token.name}
          </Text>
        </View>
        
        <View className="items-end mr-4">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            {formatCurrency(token.price)}
          </Text>
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            Vol {formatCurrency(token.volume24h, 0, true)}
          </Text>
        </View>
        
        <View className="items-end min-w-[80px]">
          <View className="flex-row items-center">
            {isPositive ? (
              <TrendingUp size={14} color={colors.success[500]} />
            ) : (
              <TrendingDown size={14} color={colors.error[500]} />
            )}
            <Text
              className={`text-sm font-medium ml-1 ${
                isPositive ? 'text-success-500' : 'text-error-500'
              }`}
            >
              {formatPercent(token.change24h)}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}