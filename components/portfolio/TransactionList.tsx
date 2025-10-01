import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft, Clock } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { Transaction } from '@/services/portfolioService';
import { formatAddress, formatCurrency } from '@/lib/utils';

interface TransactionListProps {
  transactions: Transaction[];
  onTransactionPress?: (transaction: Transaction) => void;
}

export function TransactionList({ transactions, onTransactionPress }: TransactionListProps) {
  const { colors } = useTheme();

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'send':
        return <ArrowUpRight size={20} color={colors.error[500]} />;
      case 'receive':
        return <ArrowDownLeft size={20} color={colors.success[500]} />;
      case 'swap':
        return <ArrowRightLeft size={20} color={colors.primary[500]} />;
      default:
        return <Clock size={20} color={colors.gray[500]} />;
    }
  };

  const getTransactionTitle = (type: Transaction['type']) => {
    switch (type) {
      case 'send':
        return 'Sent';
      case 'receive':
        return 'Received';
      case 'swap':
        return 'Swapped';
      default:
        return 'Transaction';
    }
  };

  if (transactions.length === 0) {
    return (
      <View className="bg-white dark:bg-gray-800 rounded-2xl p-6 items-center">
        <Text className="text-gray-500 dark:text-gray-400 text-center">
          No recent transactions
        </Text>
      </View>
    );
  }

  return (
    <View className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
      {transactions.map((transaction, index) => (
        <Pressable
          key={transaction.signature}
          onPress={() => onTransactionPress?.(transaction)}
          className={`p-4 ${
            index !== transactions.length - 1 
              ? 'border-b border-gray-100 dark:border-gray-700' 
              : ''
          }`}
        >
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full items-center justify-center mr-3">
              {getTransactionIcon(transaction.type)}
            </View>
            
            <View className="flex-1">
              <Text className="text-base font-medium text-gray-900 dark:text-white">
                {getTransactionTitle(transaction.type)} {transaction.token}
              </Text>
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                {formatAddress(transaction.signature, 8)}
              </Text>
              <Text className="text-xs text-gray-400 dark:text-gray-500">
                {new Date(transaction.timestamp).toLocaleDateString()}
              </Text>
            </View>
            
            <View className="items-end">
              <Text className="text-base font-medium text-gray-900 dark:text-white">
                {transaction.type === 'send' ? '-' : '+'}{transaction.amount.toFixed(4)} {transaction.token}
              </Text>
              <Text
                className={`text-sm ${
                  transaction.status === 'confirmed'
                    ? 'text-success-500'
                    : transaction.status === 'failed'
                    ? 'text-error-500'
                    : 'text-warning-500'
                }`}
              >
                {transaction.status}
              </Text>
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );
}