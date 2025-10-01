import React from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Send, QrCode, Eye, EyeOff } from 'lucide-react-native';
import { useWalletStore } from '@/stores/walletStore';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { useTheme } from '@/contexts/ThemeContext';
import { PortfolioHeader } from '@/components/portfolio/PortfolioHeader';
import { BalanceCard } from '@/components/portfolio/BalanceCard';
import { TokenList } from '@/components/portfolio/TokenList';
import { TransactionList } from '@/components/portfolio/TransactionList';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { formatCurrency } from '@/lib/utils';

export default function PortfolioScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { publicKey, isConnected } = useWalletStore();
  const { 
    totalValue, 
    solBalance, 
    tokens, 
    recentTransactions, 
    isLoading, 
    showBalance,
    toggleBalanceVisibility,
    refreshPortfolio 
  } = usePortfolioStore();

  const handleRefresh = async () => {
    if (publicKey) {
      await refreshPortfolio(publicKey.toBase58());
    }
  };

  if (!isConnected) {
    return (
      <View className="flex-1 justify-center items-center bg-white dark:bg-gray-900 px-6">
        <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Connect Your Wallet
        </Text>
        <Text className="text-gray-600 dark:text-gray-300 text-center mb-8">
          Connect a Solana wallet to view your portfolio and start trading.
        </Text>
        <PrimaryButton
          title="Connect Wallet"
          onPress={() => router.push('/onboarding')}
        />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-gray-900"
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
      }
    >
      <PortfolioHeader />
      
      <View className="px-4 mt-6">
        {/* Total Balance */}
        <View className="bg-white dark:bg-gray-800 rounded-2xl p-6 mb-6 shadow-sm">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-sm text-gray-500 dark:text-gray-400">
              Total Balance
            </Text>
            <Pressable onPress={toggleBalanceVisibility}>
              {showBalance ? (
                <EyeOff size={20} color={colors.gray[400]} />
              ) : (
                <Eye size={20} color={colors.gray[400]} />
              )}
            </Pressable>
          </View>
          <Text className="text-3xl font-bold text-gray-900 dark:text-white">
            {showBalance ? formatCurrency(totalValue) : '***'}
          </Text>
        </View>

        {/* Quick Actions */}
        <View className="flex-row justify-between mb-6">
          <PrimaryButton
            title="Send"
            icon={<Send size={20} color="white" />}
            onPress={() => router.push('/send')}
            style={{ flex: 1, marginRight: 8 }}
          />
          <PrimaryButton
            title="Receive"
            icon={<QrCode size={20} color="white" />}
            onPress={() => router.push('/receive')}
            style={{ flex: 1, marginLeft: 8 }}
            variant="secondary"
          />
        </View>

        {/* SOL Balance */}
        <BalanceCard
          symbol="SOL"
          name="Solana"
          balance={solBalance}
          value={solBalance * 100} // Mock price
          change24h={5.2}
          showBalance={showBalance}
        />

        {/* Token List */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Tokens
          </Text>
          <TokenList tokens={tokens} showBalance={showBalance} />
        </View>

        {/* Recent Transactions */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </Text>
            <Pressable>
              <Text className="text-primary-500 font-medium">View All</Text>
            </Pressable>
          </View>
          <TransactionList transactions={recentTransactions} />
        </View>
      </View>
    </ScrollView>
  );
}