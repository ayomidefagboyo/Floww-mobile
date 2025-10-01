import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { TrendingUp, TrendingDown } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { formatCurrency, formatPercent } from '@/lib/utils';

interface BalanceCardProps {
  symbol: string;
  name: string;
  balance: number;
  value: number;
  change24h: number;
  showBalance: boolean;
  onPress?: () => void;
}

export function BalanceCard({
  symbol,
  name,
  balance,
  value,
  change24h,
  showBalance,
  onPress,
}: BalanceCardProps) {
  const { colors } = useTheme();
  const isPositive = change24h >= 0;

  return (
    <Pressable
      onPress={onPress}
      className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-4 shadow-sm"
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 bg-orange-500 rounded-full items-center justify-center mr-3">
            <Text className="text-white font-bold text-lg">
              {symbol.substring(0, 1)}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-semibold text-gray-900 dark:text-white">
              {name}
            </Text>
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              {showBalance ? `${balance.toFixed(4)} ${symbol}` : '*** ***'}
            </Text>
          </View>
        </View>
        
        <View className="items-end">
          <Text className="text-base font-semibold text-gray-900 dark:text-white">
            {showBalance ? formatCurrency(value) : '***'}
          </Text>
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
              {formatPercent(change24h)}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}