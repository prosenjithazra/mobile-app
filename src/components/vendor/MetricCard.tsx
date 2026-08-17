import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: string;
  variant?: 'terracotta' | 'mustard' | 'sage' | 'neutral';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  variant = 'neutral',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'terracotta':
        return {
          iconBg: Palette.terracottaLight,
          accent: Palette.terracotta,
        };
      case 'mustard':
        return {
          iconBg: Palette.mustardLight,
          accent: Palette.mustardDark,
        };
      case 'sage':
        return {
          iconBg: Palette.sageLight,
          accent: Palette.sage,
        };
      case 'neutral':
      default:
        return {
          iconBg: Palette.sandBg,
          accent: Palette.charcoal,
        };
    }
  };

  const currentVariant = getVariantStyles();

  return (
    <View style={[styles.card, Shadows.soft]}>
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: currentVariant.iconBg }]}>
          {icon}
        </View>
        {trend && (
          <View style={styles.trendBadge}>
            <Text style={styles.trendText}>{trend}</Text>
          </View>
        )}
      </View>

      <Text style={styles.valueText}>{value}</Text>
      <Text style={styles.titleText}>{title}</Text>
      {subtitle && <Text style={styles.subtitleText}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    flex: 1,
    minWidth: 140,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendBadge: {
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  trendText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.sageDark,
  },
  valueText: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
    letterSpacing: -0.5,
  },
  titleText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  subtitleText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Palette.charcoalSubtle,
    marginTop: 2,
  },
});
