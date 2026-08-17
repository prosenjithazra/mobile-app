import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Palette, Typography } from '@/constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'neutral' | 'outline' | 'dark';
  size?: 'sm' | 'md';
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'neutral',
  size = 'sm',
  style,
  textStyle,
  icon,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          container: { backgroundColor: Palette.terracottaLight, borderColor: 'transparent' },
          text: { color: Palette.terracottaDark },
        };
      case 'secondary':
        return {
          container: { backgroundColor: Palette.mustardLight, borderColor: 'transparent' },
          text: { color: Palette.mustardDark },
        };
      case 'success':
        return {
          container: { backgroundColor: Palette.sageLight, borderColor: 'transparent' },
          text: { color: Palette.sage },
        };
      case 'warning':
        return {
          container: { backgroundColor: Palette.warningLight, borderColor: 'transparent' },
          text: { color: Palette.warning },
        };
      case 'outline':
        return {
          container: { backgroundColor: 'transparent', borderColor: Palette.surfaceBorder, borderWidth: 1 },
          text: { color: Palette.charcoalMuted },
        };
      case 'dark':
        return {
          container: { backgroundColor: Palette.charcoal, borderColor: 'transparent' },
          text: { color: Palette.sandLight },
        };
      case 'neutral':
      default:
        return {
          container: { backgroundColor: Palette.sandBg, borderColor: 'transparent' },
          text: { color: Palette.charcoalMuted },
        };
    }
  };

  const currentVariant = getVariantStyles();

  return (
    <View
      style={[
        styles.baseContainer,
        size === 'sm' ? styles.smContainer : styles.mdContainer,
        currentVariant.container,
        style,
      ]}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text
        style={[
          styles.baseText,
          size === 'sm' ? styles.smText : styles.mdText,
          currentVariant.text,
          textStyle,
        ]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 9999,
    alignSelf: 'flex-start',
  },
  smContainer: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  mdContainer: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  iconContainer: {
    marginRight: 4,
  },
  baseText: {
    fontFamily: Typography.fontFamily,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  smText: {
    fontSize: 11,
    lineHeight: 14,
  },
  mdText: {
    fontSize: 13,
    lineHeight: 16,
  },
});
