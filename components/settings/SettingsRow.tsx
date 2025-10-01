import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface SettingsRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  titleColor?: string;
  value?: React.ReactNode;
  onPress?: () => void;
  showChevron?: boolean;
  isLast?: boolean;
}

export function SettingsRow({
  icon,
  title,
  subtitle,
  titleColor,
  value,
  onPress,
  showChevron = true,
  isLast = false,
}: SettingsRowProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      className={`px-4 py-4 flex-row items-center ${
        !isLast ? 'border-b border-gray-100 dark:border-gray-700' : ''
      }`}
      disabled={!onPress}
    >
      {icon}
      
      <View className="flex-1 ml-3">
        <Text
          style={{ color: titleColor || colors.gray[900] }}
          className="text-base font-medium dark:text-white"
        >
          {title}
        </Text>
        {subtitle && (
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            {subtitle}
          </Text>
        )}
      </View>
      
      {value && <View className="mr-2">{value}</View>}
      
      {showChevron && onPress && (
        <ChevronRight size={20} color={colors.gray[400]} />
      )}
    </Pressable>
  );
}