import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShoppingBag, ArrowRight } from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

interface FloatingCartBarProps {
  onPress: () => void;
  bottom?: number;
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({ onPress, bottom }) => {
  const insets = useSafeAreaInsets();
  const { cartItemCount, cartTotal, cartStore } = useApp();

  if (cartItemCount === 0) return null;

  const isIOS = Platform.OS === 'ios';
  const isWeb = Platform.OS === 'web';
  const bottomInset = insets.bottom;

  const tabBarHeight = isIOS
    ? (bottomInset > 0 ? 56 + bottomInset : 86)
    : isWeb
    ? 78
    : (bottomInset > 0 ? 58 + bottomInset + 8 : 76);

  const defaultBottom = tabBarHeight + 10;
  const bottomPosition = bottom !== undefined ? bottom : defaultBottom;

  return (
    <View style={[styles.floatingContainer, { bottom: bottomPosition }]}>
      <TouchableOpacity
        activeOpacity={0.92}
        onPress={onPress}
        style={[styles.cartBar, Shadows.floating]}>
        {/* Left Side: Store & Count */}
        <View style={styles.leftContent}>
          <View style={styles.iconCircle}>
            <ShoppingBag size={17} color={Palette.white} />
            <View style={styles.badgeCount}>
              <Text style={styles.badgeText}>{cartItemCount}</Text>
            </View>
          </View>

          <View style={styles.textColumn}>
            <Text style={styles.itemCountText}>
              {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'} • ₹{cartTotal}
            </Text>
            <Text style={styles.storeNameText} numberOfLines={1}>
              From {cartStore?.name || 'Local Store'}
            </Text>
          </View>
        </View>

        {/* Right Side: View Basket CTA */}
        <View style={styles.rightContent}>
          <Text style={styles.viewBasketText}>View Basket</Text>
          <View style={styles.arrowCircle}>
            <ArrowRight size={13} color={Palette.terracotta} strokeWidth={3} />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    left: 14,
    right: 14,
    zIndex: 999,
  },
  cartBar: {
    backgroundColor: Palette.terracotta,
    borderRadius: Radius.card,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Palette.terracottaDark,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: Radius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badgeCount: {
    position: 'absolute',
    top: -3,
    right: -3,
    backgroundColor: Palette.mustard,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Palette.terracotta,
  },
  badgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    fontWeight: '800',
    color: Palette.white,
  },
  textColumn: {
    flex: 1,
  },
  itemCountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    fontWeight: '800',
    color: Palette.white,
  },
  storeNameText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 1,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  viewBasketText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '800',
    color: Palette.white,
  },
  arrowCircle: {
    width: 22,
    height: 22,
    borderRadius: Radius.xs,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
