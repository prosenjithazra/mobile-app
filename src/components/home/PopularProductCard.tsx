import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Heart, Store as StoreIcon } from 'lucide-react-native';
import { Product } from '@/types';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { useApp } from '@/context/AppContext';

interface PopularProductCardProps {
  product: Product;
  onPress: () => void;
  width?: number | string;
}

export const PopularProductCard: React.FC<PopularProductCardProps> = ({
  product,
  onPress,
  width = 175,
}) => {
  const { addToCart, updateQuantity, getItemQuantity, toggleWishlist, isInWishlist } = useApp();

  const quantity = getItemQuantity(product.id);
  const isWishlisted = isInWishlist(product.id);

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={[
        styles.cardContainer,
        typeof width === 'number' ? { width } : { width: width as any },
        Shadows.soft,
      ]}>
      {/* Product Image Box */}
      <View style={styles.imageBox}>
        <Image source={{ uri: product.imageUrl }} style={styles.productImage} resizeMode="cover" />

        {/* Discount Badge */}
        {product.discountPercent > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{product.discountPercent}% OFF</Text>
          </View>
        )}

        {/* Wishlist Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => toggleWishlist(product.id)}
          style={styles.wishlistBtn}>
          <Heart
            size={14}
            color={isWishlisted ? Palette.terracotta : Palette.charcoalSubtle}
            fill={isWishlisted ? Palette.terracotta : 'transparent'}
          />
        </TouchableOpacity>

        {/* Weight Tag */}
        <View style={styles.weightBadge}>
          <Text style={styles.weightText}>{product.weight}</Text>
        </View>
      </View>

      {/* Details */}
      <View style={styles.content}>
        {/* Store Name Badge */}
        <View style={styles.storeRow}>
          <StoreIcon size={10} color={Palette.charcoalMuted} />
          <Text style={styles.storeNameText} numberOfLines={1}>
            {product.storeName}
          </Text>
        </View>

        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.bengaliName} numberOfLines={1}>
          {product.bengaliName}
        </Text>

        {/* Price & Action Row */}
        <View style={styles.priceActionRow}>
          <View style={styles.priceCol}>
            <Text style={styles.priceText}>₹{product.price}</Text>
            {product.mrp > product.price && (
              <Text style={styles.mrpText}>₹{product.mrp}</Text>
            )}
          </View>

          <View style={styles.actionCol}>
            <QuantitySelector
              quantity={quantity}
              onIncrement={() => addToCart(product, 1)}
              onDecrement={() => updateQuantity(product.id, quantity - 1)}
              size="sm"
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    overflow: 'hidden',
  },
  imageBox: {
    height: 125,
    width: '100%',
    position: 'relative',
    backgroundColor: Palette.sandBg,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: Palette.terracotta,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  discountText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 9.5,
    fontWeight: '800',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: Radius.xs,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weightBadge: {
    position: 'absolute',
    bottom: 6,
    left: 8,
    backgroundColor: 'rgba(26, 25, 24, 0.8)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  weightText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    padding: 10,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 3,
  },
  storeNameText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    fontWeight: '700',
  },
  productName: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
    lineHeight: 16,
    minHeight: 32,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 10.5,
    color: Palette.charcoalSubtle,
    marginTop: 2,
    marginBottom: 8,
  },
  priceActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  priceCol: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  priceText: {
    fontFamily: Typography.fontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  mrpText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
    textDecorationLine: 'line-through',
  },
  actionCol: {
    alignItems: 'flex-end',
  },
});
