import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { RotateCcw, Plus, Check } from 'lucide-react-native';
import { PRODUCTS } from '@/data/products';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { Product } from '@/types';

interface BuyAgainSectionProps {
  onSelectProduct: (product: Product) => void;
}

export const BuyAgainSection: React.FC<BuyAgainSectionProps> = ({ onSelectProduct }) => {
  const { addToCart, getItemQuantity } = useApp();

  const buyAgainProducts = PRODUCTS.filter((p) => p.isBuyAgain).slice(0, 6);

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <View style={styles.iconBox}>
            <RotateCcw size={15} color={Palette.mustardDark} />
          </View>
          <View>
            <Text style={styles.sectionTitle}>Buy Again</Text>
            <Text style={styles.sectionSubtitle}>আপনার নিত্যপ্রয়োজনীয় কেনাকাটা</Text>
          </View>
        </View>

        <View style={styles.savedBadge}>
          <Text style={styles.savedText}>Past Favorites</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {buyAgainProducts.map((product) => {
          const inCartCount = getItemQuantity(product.id);

          return (
            <TouchableOpacity
              key={product.id}
              activeOpacity={0.88}
              onPress={() => onSelectProduct(product)}
              style={[styles.card, Shadows.soft]}>
              <View style={styles.imageWrapper}>
                <Image
                  source={{ uri: product.imageUrl }}
                  style={styles.productImg}
                  resizeMode="cover"
                />
                <View style={styles.weightPill}>
                  <Text style={styles.weightText}>{product.weight}</Text>
                </View>
              </View>

              <Text style={styles.productName} numberOfLines={1}>
                {product.name}
              </Text>
              <Text style={styles.storeText} numberOfLines={1}>
                {product.storeName}
              </Text>

              <View style={styles.bottomRow}>
                <Text style={styles.priceText}>₹{product.price}</Text>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={(e) => {
                    e.stopPropagation?.();
                    addToCart(product, 1);
                  }}
                  style={[
                    styles.addAgainBtn,
                    inCartCount > 0 && styles.addAgainBtnActive,
                  ]}>
                  {inCartCount > 0 ? (
                    <Check size={12} color={Palette.white} strokeWidth={3} />
                  ) : (
                    <Plus size={12} color={Palette.terracotta} strokeWidth={2.5} />
                  )}
                  <Text
                    style={[
                      styles.addAgainText,
                      inCartCount > 0 && styles.addAgainTextActive,
                    ]}>
                    {inCartCount > 0 ? `Added (${inCartCount})` : 'Add Again'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Palette.mustardLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  sectionSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
  },
  savedBadge: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: Radius.xs,
  },
  savedText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    paddingHorizontal: 12,
    gap: 10,
    paddingBottom: 2,
  },
  card: {
    width: 210,
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 10,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  imageWrapper: {
    width: '100%',
    height: 110,
    borderRadius: Radius.sm,
    overflow: 'hidden',
    backgroundColor: Palette.sandBg,
    position: 'relative',
    marginBottom: 8,
  },
  productImg: {
    width: '100%',
    height: '100%',
  },
  weightPill: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(26, 25, 24, 0.75)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  weightText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    fontWeight: '700',
    color: Palette.white,
  },
  productName: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoal,
    marginBottom: 2,
  },
  storeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Palette.charcoalMuted,
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  addAgainBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracottaLight,
    paddingVertical: 4,
    paddingHorizontal: 7,
    borderRadius: Radius.xs,
    gap: 3,
    borderWidth: 1,
    borderColor: 'rgba(200, 75, 49, 0.25)',
  },
  addAgainBtnActive: {
    backgroundColor: Palette.sage,
    borderColor: Palette.sageDark,
  },
  addAgainText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  addAgainTextActive: {
    color: Palette.white,
  },
});
