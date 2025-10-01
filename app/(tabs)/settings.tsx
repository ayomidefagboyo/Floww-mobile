import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { 
  ChevronRight, 
  Wallet, 
  Globe, 
  Moon, 
  Shield, 
  HelpCircle,
  ExternalLink,
  Power
} from 'lucide-react-native';
import { useWalletStore } from '@/stores/walletStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { useTheme } from '@/contexts/ThemeContext';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { formatAddress } from '@/lib/utils';
import { FEATURE_FLAGS } from '@/lib/config';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, theme, setTheme } = useTheme();
  const { publicKey, disconnect } = useWalletStore();
  const { 
    currency, 
    rpcUrl, 
    enableNotifications,
    setCurrency,
    setRpcUrl,
    setEnableNotifications,
  } = useSettingsStore();

  const handleDisconnect = async () => {
    await disconnect();
    router.replace('/onboarding');
  };

  return (
    <ScrollView className="flex-1 bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <View className="bg-white dark:bg-gray-800 px-4 py-6">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white">
          Settings
        </Text>
      </View>

      <View className="p-4">
        {/* Wallet Section */}
        <View className="bg-white dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
          <View className="p-4 border-b border-gray-100 dark:border-gray-700">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              WALLET
            </Text>
            <View className="flex-row items-center">
              <Wallet size={20} color={colors.primary[500]} />
              <View className="ml-3 flex-1">
                <Text className="text-base font-medium text-gray-900 dark:text-white">
                  Connected Wallet
                </Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  {publicKey ? formatAddress(publicKey.toBase58()) : 'Not connected'}
                </Text>
              </View>
            </View>
          </View>
          
          <SettingsRow
            icon={<Power size={20} color={colors.error[500]} />}
            title="Disconnect Wallet"
            titleColor={colors.error[500]}
            onPress={handleDisconnect}
            showChevron={false}
          />
        </View>

        {/* App Preferences */}
        <View className="bg-white dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
          <View className="px-4 py-3">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
              PREFERENCES
            </Text>
          </View>
          
          <SettingsRow
            icon={<Moon size={20} color={colors.gray[600]} />}
            title="Dark Mode"
            value={
              <Switch
                value={theme === 'dark'}
                onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
                trackColor={{ false: colors.gray[300], true: colors.primary[500] }}
                thumbColor={colors.white}
              />
            }
            showChevron={false}
          />
          
          <SettingsRow
            icon={<Globe size={20} color={colors.gray[600]} />}
            title="Currency"
            subtitle={currency}
            onPress={() => {
              // Open currency selection modal
            }}
          />
          
          <SettingsRow
            icon={<Shield size={20} color={colors.gray[600]} />}
            title="Notifications"
            value={
              <Switch
                value={enableNotifications}
                onValueChange={setEnableNotifications}
                trackColor={{ false: colors.gray[300], true: colors.primary[500] }}
                thumbColor={colors.white}
              />
            }
            showChevron={false}
          />
        </View>

        {/* Network Settings */}
        <View className="bg-white dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
          <View className="px-4 py-3">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
              NETWORK
            </Text>
          </View>
          
          <SettingsRow
            icon={<Globe size={20} color={colors.gray[600]} />}
            title="RPC Endpoint"
            subtitle={rpcUrl.includes('mainnet') ? 'Mainnet' : 'Custom'}
            onPress={() => {
              // Open RPC selection modal
            }}
          />
        </View>

        {/* Feature Flags (Debug) */}
        {FEATURE_FLAGS.ENABLE_DEVNET && (
          <View className="bg-white dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
            <View className="px-4 py-3">
              <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
                DEVELOPER
              </Text>
            </View>
            
            <SettingsRow
              icon={<Shield size={20} color={colors.warning[500]} />}
              title="Devnet Mode"
              subtitle="For testing purposes"
              value={
                <Switch
                  value={false}
                  onValueChange={() => {}}
                  trackColor={{ false: colors.gray[300], true: colors.warning[500] }}
                  thumbColor={colors.white}
                />
              }
              showChevron={false}
            />
          </View>
        )}

        {/* Support */}
        <View className="bg-white dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
          <View className="px-4 py-3">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
              SUPPORT
            </Text>
          </View>
          
          <SettingsRow
            icon={<HelpCircle size={20} color={colors.gray[600]} />}
            title="Help Center"
            onPress={() => {
              // Open help center
            }}
          />
          
          <SettingsRow
            icon={<ExternalLink size={20} color={colors.gray[600]} />}
            title="Terms of Service"
            onPress={() => {
              // Open terms
            }}
          />
          
          <SettingsRow
            icon={<ExternalLink size={20} color={colors.gray[600]} />}
            title="Privacy Policy"
            onPress={() => {
              // Open privacy policy
            }}
            isLast
          />
        </View>

        {/* App Version */}
        <View className="items-center py-6">
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            Floww v1.0.0
          </Text>
          <Text className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Built on Solana
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}