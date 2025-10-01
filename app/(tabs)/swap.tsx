import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { ArrowUpDown, Settings, Info } from 'lucide-react-native';
import { useWalletStore } from '@/stores/walletStore';
import { useSwapStore } from '@/stores/swapStore';
import { useTheme } from '@/contexts/ThemeContext';
import { SwapTokenInput } from '@/components/swap/SwapTokenInput';
import { SwapSettings } from '@/components/swap/SwapSettings';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { formatCurrency } from '@/lib/utils';

export default function SwapScreen() {
  const { colors } = useTheme();
  const { isConnected } = useWalletStore();
  const { 
    fromToken, 
    toToken, 
    fromAmount, 
    toAmount, 
    quote, 
    isLoading, 
    slippage,
    setFromToken,
    setToToken,
    setFromAmount,
    getQuote,
    executeSwap,
    swapTokens,
  } = useSwapStore();

  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (fromToken && toToken && fromAmount && parseFloat(fromAmount) > 0) {
      const timer = setTimeout(() => {
        getQuote();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [fromToken, toToken, fromAmount]);

  const handleSwap = async () => {
    try {
      await executeSwap();
      Alert.alert('Success', 'Swap completed successfully!');
    } catch (error) {
      console.error('Swap error:', error);
      Alert.alert('Error', 'Failed to execute swap. Please try again.');
    }
  };

  const canSwap = fromToken && toToken && fromAmount && parseFloat(fromAmount) > 0 && quote;

  return (
    <ScrollView className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-800 px-4 py-6">
        <View className="flex-row justify-between items-center">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">
            Swap
          </Text>
          <Pressable
            onPress={() => setShowSettings(true)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
          >
            <Settings size={20} color={colors.gray[600]} />
          </Pressable>
        </View>
      </View>

      <View className="p-4">
        {/* Swap Interface */}
        <View className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-4">
          {/* From Token */}
          <SwapTokenInput
            label="From"
            token={fromToken}
            amount={fromAmount}
            onTokenSelect={setFromToken}
            onAmountChange={setFromAmount}
            showBalance
          />

          {/* Swap Button */}
          <View className="flex-row justify-center py-4">
            <Pressable
              onPress={swapTokens}
              className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full"
            >
              <ArrowUpDown size={20} color={colors.primary[500]} />
            </Pressable>
          </View>

          {/* To Token */}
          <SwapTokenInput
            label="To"
            token={toToken}
            amount={toAmount}
            onTokenSelect={setToToken}
            onAmountChange={() => {}}
            readOnly
          />
        </View>

        {/* Quote Information */}
        {quote && (
          <View className="bg-white dark:bg-gray-800 rounded-xl p-4 mb-4">
            <View className="flex-row items-center mb-3">
              <Info size={16} color={colors.primary[500]} />
              <Text className="text-sm font-medium text-primary-500 ml-2">
                Quote Details
              </Text>
            </View>
            
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Rate
                </Text>
                <Text className="text-sm text-gray-900 dark:text-white">
                  1 {fromToken?.symbol} = {(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(6)} {toToken?.symbol}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Price Impact
                </Text>
                <Text className="text-sm text-gray-900 dark:text-white">
                  {quote.priceImpact}%
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Slippage
                </Text>
                <Text className="text-sm text-gray-900 dark:text-white">
                  {slippage}%
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Network Fee
                </Text>
                <Text className="text-sm text-gray-900 dark:text-white">
                  ~0.00025 SOL
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Swap Button */}
        <PrimaryButton
          title={
            !isConnected 
              ? "Connect Wallet" 
              : isLoading 
              ? "Getting Quote..." 
              : "Swap"
          }
          onPress={isConnected ? handleSwap : () => {}}
          disabled={!canSwap || isLoading}
          loading={isLoading}
        />

        {/* Disclaimer */}
        <Text className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
          Swaps are powered by Jupiter. Prices are estimates and may change.
        </Text>
      </View>

      {/* Swap Settings Modal */}
      <SwapSettings
        visible={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </ScrollView>
  );
}