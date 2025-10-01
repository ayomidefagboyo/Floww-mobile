import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  PressableProps,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

interface PrimaryButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export function PrimaryButton({
  title,
  loading = false,
  variant = 'primary',
  size = 'medium',
  icon,
  style,
  disabled,
  ...props
}: PrimaryButtonProps) {
  const { colors } = useTheme();

  const getBackgroundColor = () => {
    if (disabled || loading) return colors.gray[300];
    
    switch (variant) {
      case 'primary':
        return colors.primary[500];
      case 'secondary':
        return colors.secondary[500];
      case 'outline':
        return 'transparent';
      default:
        return colors.primary[500];
    }
  };

  const getTextColor = () => {
    if (disabled || loading) return colors.gray[500];
    
    switch (variant) {
      case 'outline':
        return colors.primary[500];
      default:
        return colors.white;
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'small':
        return { paddingHorizontal: 16, paddingVertical: 8 };
      case 'large':
        return { paddingHorizontal: 24, paddingVertical: 16 };
      default:
        return { paddingHorizontal: 20, paddingVertical: 12 };
    }
  };

  const borderStyle = variant === 'outline' ? {
    borderWidth: 2,
    borderColor: disabled ? colors.gray[300] : colors.primary[500],
  } : {};

  return (
    <Pressable
      {...props}
      disabled={disabled || loading}
      style={({ pressed }) => [
        {
          backgroundColor: getBackgroundColor(),
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.8 : 1,
          ...getPadding(),
          ...borderStyle,
        },
        style,
      ]}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={getTextColor()}
          style={{ marginRight: icon || title ? 8 : 0 }}
        />
      )}
      
      {icon && !loading && (
        <React.Fragment>
          {icon}
          {title && <Text style={{ width: 8 }} />}
        </React.Fragment>
      )}
      
      {title && (
        <Text
          style={{
            color: getTextColor(),
            fontSize: size === 'small' ? 14 : size === 'large' ? 18 : 16,
            fontWeight: '600',
          }}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}