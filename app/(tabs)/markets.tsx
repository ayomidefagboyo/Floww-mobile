import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  RefreshControl,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search, TrendingUp, TrendingDown } from 'lucide-react-native';
import { useQuery } from '@tanstack/react-query';
import { useTheme } from '@/contexts/ThemeContext';
import { marketService } from '@/services/marketService';
import { TokenRow } from '@/components/markets/TokenRow';
import { formatCurrency, formatPercent } from '@/lib/utils';

export default function MarketsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const { data: tokens = [], isLoading, refetch } = useQuery({
    queryKey: ['market-tokens'],
    queryFn: marketService.getTopTokens,
  });

  const filteredTokens = tokens.filter(token =>
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const topGainers = tokens
    .filter(t => t.change24h > 0)
    .sort((a, b) => b.change24h - a.change24h)
    .slice(0, 3);

  const topLosers = tokens
    .filter(t => t.change24h < 0)
    .sort((a, b) => a.change24h - b.change24h)
    .slice(0, 3);

  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-gray-900"
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={refetch} />
      }
    >
      {/* Header */}
      <View className="bg-white dark:bg-gray-800 px-4 py-6">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Markets
        </Text>
        
        {/* Search */}
        <View className="flex-row items-center bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3">
          <Search size={20} color={colors.gray[400]} />
          <TextInput
            className="flex-1 ml-3 text-gray-900 dark:text-white"
            placeholder="Search tokens..."
            placeholderTextColor={colors.gray[400]}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Market Overview */}
      <View className="px-4 py-6">
        <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Market Overview
        </Text>
        
        <View className="flex-row justify-between mb-6">
          {/* Top Gainers */}
          <View className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-4 mr-2">
            <View className="flex-row items-center mb-2">
              <TrendingUp size={16} color={colors.success[500]} />
              <Text className="text-sm font-medium text-success-500 ml-1">
                Top Gainers
              </Text>
            </View>
            {topGainers.slice(0, 2).map((token, index) => (
              <View key={token.address} className="flex-row justify-between items-center py-1">
                <Text className="text-sm text-gray-900 dark:text-white">
                  {token.symbol}
                </Text>
                <Text className="text-sm font-medium text-success-500">
                  {formatPercent(token.change24h)}
                </Text>
              </View>
            ))}
          </View>

          {/* Top Losers */}
          <View className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-4 ml-2">
            <View className="flex-row items-center mb-2">
              <TrendingDown size={16} color={colors.error[500]} />
              <Text className="text-sm font-medium text-error-500 ml-1">
                Top Losers
              </Text>
            </View>
            {topLosers.slice(0, 2).map((token, index) => (
              <View key={token.address} className="flex-row justify-between items-center py-1">
                <Text className="text-sm text-gray-900 dark:text-white">
                  {token.symbol}
                </Text>
                <Text className="text-sm font-medium text-error-500">
                  {formatPercent(token.change24h)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Token List */}
        <View className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden">
          <View className="flex-row justify-between items-center px-4 py-3 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Token
            </Text>
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Price
            </Text>
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
              24h Change
            </Text>
          </View>
          
          {filteredTokens.map((token, index) => (
            <TokenRow
              key={token.address}
              token={token}
              onPress={() => router.push(`/token/${token.address}`)}
              isLast={index === filteredTokens.length - 1}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}