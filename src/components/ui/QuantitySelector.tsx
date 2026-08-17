import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  addLabel?: string;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  size = 'md',
  style,
  addLabel = '+ Add',
}) => {
  if (quantity === 0) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onIncrement}
        style={[
          styles.addButton,
          size === 'sm' && styles.addButtonSm,
          size === 'lg' && styles.addButtonLg,
          Shadows.soft,
          style,
        ]}>
        <Text
          style={[
            styles.addButtonText,
            size === 'sm' && styles.addButtonTextSm,
            size === 'lg' && styles.addButtonTextLg,
          ]}>
          {addLabel}
        </Text>
      </TouchableOpacity>
    );
  }

  const iconSize = size === 'sm' ? 13 : size === 'lg' ? 17 : 15;

  return (
    <View
      style={[
        styles.activeContainer,
        size === 'sm' && styles.activeContainerSm,
        size === 'lg' && styles.activeContainerLg,
        Shadows.soft,
        style,
      ]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onDecrement}
        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        style={styles.counterBtn}>
        <Minus size={iconSize} color={Palette.white} strokeWidth={2.5} />
      </TouchableOpacity>

      <View style={styles.numberWrapper}>
        <Text
          style={[
            styles.numberText,
            size === 'sm' && styles.numberTextSm,
            size === 'lg' && styles.numberTextLg,
          ]}>
          {quantity}
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onIncrement}
        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
        style={styles.counterBtn}>
        <Plus size={iconSize} color={Palette.white} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  addButton: {
    backgroundColor: Palette.terracotta,
    height: 44,
    paddingHorizontal: 14,
    borderRadius: Radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.terracottaDark,
    width: '100%',
  },
  addButtonSm: {
    height: 28,
    paddingVertical: 0,
    paddingHorizontal: 10,
    borderRadius: Radius.xs,
    width: 'auto',
  },
  addButtonLg: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: Radius.button,
    width: '100%',
  },
  addButtonText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.3,
  },
  addButtonTextSm: {
    fontSize: 11.5,
  },
  addButtonTextLg: {
    fontSize: 14,
  },
  activeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracotta,
    borderRadius: Radius.button,
    height: 44,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
    width: '100%',
  },
  activeContainerSm: {
    height: 28,
    paddingVertical: 0,
    paddingHorizontal: 5,
    minWidth: 74,
    borderRadius: Radius.xs,
    width: 'auto',
  },
  activeContainerLg: {
    height: 48,
    paddingHorizontal: 14,
    minWidth: 100,
    borderRadius: Radius.button,
    width: '100%',
  },
  counterBtn: {
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberWrapper: {
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontWeight: '800',
    fontSize: 13,
    minWidth: 16,
    textAlign: 'center',
  },
  numberTextSm: {
    fontSize: 11.5,
    minWidth: 12,
  },
  numberTextLg: {
    fontSize: 15,
    minWidth: 20,
  },
});
