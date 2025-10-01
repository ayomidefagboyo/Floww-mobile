import React from 'react';
import { View, Text } from 'react-native';
import { Token } from '@/services/portfolioService';
import { BalanceCard } from './BalanceCard';

interface TokenListProps {
  tokens: Token[];
  showBalance: boolean;
  onTokenPress?: (token: Token) => void;
}

export function TokenList({ tokens, showBalance, onTokenPress }: TokenListProps) {
  if (tokens.length === 0) {
    return (
      <View className="bg-white dark:bg-gray-800 rounded-2xl p-6 items-center">
        <Text className="text-gray-500 dark:text-gray-400 text-center">
          No tokens found in your wallet
        </Text>
      </View>
    );
  }

  return (
    <View>
      {tokens.map((token) => (
        <BalanceCard
          key={token.address}
          symbol={token.symbol}
          name={token.name}
          balance={token.balance}
          value={token.value}
          change24h={token.change24h}
          showBalance={showBalance}
          onPress={() => onTokenPress?.(token)}
        />
      ))}
    </View>
  );
}