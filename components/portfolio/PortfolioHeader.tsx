import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Bell, User } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useWalletStore } from '@/stores/walletStore';
import { formatAddress } from '@/lib/utils';

export function PortfolioHeader() {
  const { colors } = useTheme();
  const { publicKey } = useWalletStore();

  return (
    <View className="bg-white dark:bg-gray-800 px-4 pt-12 pb-6">
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-primary-500 rounded-full items-center justify-center mr-3">
            <User size={20} color="white" />
          </View>
          <View>
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              Welcome back
            </Text>
            <Text className="text-lg font-semibold text-gray-900 dark:text-white">
              {publicKey ? formatAddress(publicKey.toBase58(), 4) : 'User'}
            </Text>
          </View>
        </View>
        
        <Pressable className="p-2">
          <Bell size={24} color={colors.gray[600]} />
        </Pressable>
      </View>
    </View>
  );
}