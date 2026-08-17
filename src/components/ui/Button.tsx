import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'success';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  style,
  textStyle,
  fullWidth = false,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          container: { backgroundColor: Palette.mustard, borderColor: 'transparent' },
          text: { color: Palette.white },
        };
      case 'outline':
        return {
          container: { backgroundColor: 'transparent', borderColor: Palette.surfaceBorder, borderWidth: 1.5 },
          text: { color: Palette.charcoal },
        };
      case 'ghost':
        return {
          container: { backgroundColor: 'transparent', borderColor: 'transparent' },
          text: { color: Palette.terracotta },
        };
      case 'dark':
        return {
          container: { backgroundColor: Palette.charcoal, borderColor: 'transparent' },
          text: { color: Palette.sandLight },
        };
      case 'success':
        return {
          container: { backgroundColor: Palette.sage, borderColor: 'transparent' },
          text: { color: Palette.white },
        };
      case 'primary':
      default:
        return {
          container: { backgroundColor: Palette.terracotta, borderColor: 'transparent' },
          text: { color: Palette.white },
        };
    }
  };

  const currentVariant = getVariantStyles();

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          container: styles.smContainer,
          text: styles.smText,
          iconGap: 6,
        };
      case 'lg':
        return {
          container: styles.lgContainer,
          text: styles.lgText,
          iconGap: 10,
        };
      case 'md':
      default:
        return {
          container: styles.mdContainer,
          text: styles.mdText,
          iconGap: 8,
        };
    }
  };

  const currentSize = getSizeStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.baseContainer,
        currentSize.container,
        currentVariant.container,
        fullWidth && styles.fullWidth,
        variant === 'primary' && Shadows.soft,
        disabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={currentVariant.text.color} size="small" />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' && (
            <View style={{ marginRight: currentSize.iconGap }}>{icon}</View>
          )}
          <Text
            style={[
              styles.baseText,
              currentSize.text,
              currentVariant.text,
              textStyle,
            ]}>
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <View style={{ marginLeft: currentSize.iconGap }}>{icon}</View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    borderRadius: Radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smContainer: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  mdContainer: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  lgContainer: {
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 16,
  },
  baseText: {
    fontFamily: Typography.fontFamily,
    fontWeight: '700',
    textAlign: 'center',
  },
  smText: {
    fontSize: 13,
  },
  mdText: {
    fontSize: 15,
  },
  lgText: {
    fontSize: 17,
  },
  disabled: {
    opacity: 0.5,
  },
});
