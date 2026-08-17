import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Heart,
  Share2,
  Store as StoreIcon,
  ShieldCheck,
  Truck,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Star,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { PopularProductCard } from '@/components/home/PopularProductCard';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';

export default function ProductDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    products,
    stores,
    addToCart,
    updateQuantity,
    getItemQuantity,
    toggleWishlist,
    isInWishlist,
  } = useApp();

  const product = products.find((p) => p.id === id) || PRODUCTS[0];
  const store = stores.find((s) => s.id === product.storeId) || stores[0];

  const quantity = getItemQuantity(product.id);
  const isWishlisted = isInWishlist(product.id);

  // Related products from same category or store
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.categoryId === product.categoryId || p.storeId === product.storeId))
    .slice(0, 4);

  const handleBuyNow = () => {
    if (quantity === 0) {
      addToCart(product, 1);
    }
    router.push('/checkout');
  };

  const handleSelectRelated = (p: Product) => {
    router.push(`/products/${p.id}`);
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <SafeAreaView style={styles.topHeader} edges={['top']}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.headerBtn}>
          <ArrowLeft size={20} color={Palette.charcoal} />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <TouchableOpacity activeOpacity={0.8} style={styles.headerBtn}>
            <Share2 size={18} color={Palette.charcoal} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => toggleWishlist(product.id)}
            style={styles.headerBtn}>
            <Heart
              size={18}
              color={isWishlisted ? Palette.terracotta : Palette.charcoal}
              fill={isWishlisted ? Palette.terracotta : 'transparent'}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Large Product Image Showcase */}
        <View style={styles.imageShowcase}>
          <Image
            source={{ uri: product.imageUrl }}
            style={styles.mainImage}
            resizeMode="cover"
          />

          {product.discountPercent > 0 && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discountPercent}% OFF</Text>
            </View>
          )}

          <View style={styles.weightTag}>
            <Text style={styles.weightText}>{product.weight}</Text>
          </View>
        </View>

        {/* Product Information Card */}
        <View style={[styles.infoCard, Shadows.soft]}>
          {/* Brand & Category */}
          <View style={styles.brandRow}>
            <View style={styles.brandPill}>
              <Text style={styles.brandText}>{product.brand}</Text>
            </View>
            <Text style={styles.categoryNameText}>{product.categoryName}</Text>
          </View>

          {/* Product Name */}
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.bengaliName}>{product.bengaliName}</Text>

          {/* Pricing Row */}
          <View style={styles.priceRow}>
            <View style={styles.priceGroup}>
              <Text style={styles.currentPrice}>₹{product.price}</Text>
              {product.mrp > product.price && (
                <Text style={styles.mrpPrice}>₹{product.mrp}</Text>
              )}
              {product.discountPercent > 0 && (
                <View style={styles.saveBadge}>
                  <Text style={styles.saveBadgeText}>
                    Save ₹{product.mrp - product.price}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.ratingPill}>
              <Star size={13} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.ratingText}>{product.rating}</Text>
            </View>
          </View>

          <Text style={styles.taxesText}>Price includes all local municipal taxes</Text>

          {/* Origin Store Card */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push(`/stores/${store.id}`)}
            style={styles.storeOriginBox}>
            <Image source={{ uri: store.avatarUrl }} style={styles.storeAvatar} />
            <View style={styles.storeOriginInfo}>
              <Text style={styles.packedByLabel}>Packed & Sold By</Text>
              <Text style={styles.storeOriginName}>{store.name}</Text>
              <Text style={styles.storeOriginDistance}>
                📍 {store.neighbourhood} • {store.distanceKm} km away
              </Text>
            </View>
            <View style={styles.storeVisitPill}>
              <Text style={styles.storeVisitText}>View Store</Text>
              <ArrowRight size={12} color={Palette.terracotta} strokeWidth={2.5} />
            </View>
          </TouchableOpacity>

          {/* Description */}
          <View style={styles.descSection}>
            <Text style={styles.descTitle}>About this Item</Text>
            <Text style={styles.descText}>{product.description}</Text>
          </View>

          {/* Delivery & Trust Highlights */}
          <View style={styles.highlightsGrid}>
            <View style={styles.highlightItem}>
              <Truck size={16} color={Palette.terracotta} />
              <Text style={styles.highlightText}>25–35 Min Delivery</Text>
            </View>
            <View style={styles.highlightItem}>
              <ShieldCheck size={16} color={Palette.sage} />
              <Text style={styles.highlightText}>100% Genuine Quality</Text>
            </View>
            <View style={styles.highlightItem}>
              <Sparkles size={16} color={Palette.mustardDark} />
              <Text style={styles.highlightText}>Eco Cloth Packing</Text>
            </View>
          </View>
        </View>

        {/* You May Also Need Section */}
        {relatedProducts.length > 0 && (
          <View style={styles.relatedSection}>
            <View style={styles.relatedHeader}>
              <Text style={styles.relatedTitle}>You May Also Need</Text>
              <Text style={styles.relatedSub}>একসাথে কিনতে পারেন</Text>
            </View>

            <View style={styles.relatedGrid}>
              {relatedProducts.map((item) => (
                <View key={item.id} style={styles.relatedItemWrapper}>
                  <PopularProductCard
                    product={item}
                    onPress={() => handleSelectRelated(item)}
                    width="100%"
                  />
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View style={[styles.bottomBar, Shadows.floating]}>
        <View style={styles.quantityCol}>
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => addToCart(product, 1)}
            onDecrement={() => updateQuantity(product.id, quantity - 1)}
            size="md"
            addLabel="+ Add to Basket"
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleBuyNow}
          style={styles.buyNowBtn}>
          <ShoppingBag size={16} color={Palette.white} />
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>

      {/* Floating Cart Bar */}
      <FloatingCartBar
        onPress={() => router.push('/cart')}
        bottom={Platform.select({ ios: 96, default: 80 })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
  },
  topHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    zIndex: 10,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.soft,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  imageShowcase: {
    height: 280,
    width: '100%',
    backgroundColor: Palette.sandBg,
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    bottom: 12,
    left: 14,
    backgroundColor: Palette.terracotta,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
  },
  discountText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 10.5,
    fontWeight: '800',
  },
  weightTag: {
    position: 'absolute',
    bottom: 12,
    right: 14,
    backgroundColor: 'rgba(26, 25, 24, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.xs,
  },
  weightText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 10.5,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: Palette.cardBg,
    marginHorizontal: 16,
    marginTop: -16,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  brandPill: {
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  brandText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  categoryNameText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  productName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 22,
    fontWeight: '900',
    color: Palette.charcoal,
    lineHeight: 26,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  currentPrice: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 24,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  mrpPrice: {
    fontFamily: Typography.fontFamily,
    fontSize: 15,
    color: Palette.charcoalSubtle,
    textDecorationLine: 'line-through',
  },
  saveBadge: {
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.xs,
  },
  saveBadgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.sageDark,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 4,
  },
  ratingText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  taxesText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Palette.charcoalSubtle,
    marginTop: 4,
  },
  storeOriginBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF5ED',
    padding: 10,
    borderRadius: Radius.card,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#EFE5D4',
    gap: 10,
  },
  storeAvatar: {
    width: 38,
    height: 38,
    borderRadius: Radius.sm,
  },
  storeOriginInfo: {
    flex: 1,
  },
  packedByLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    fontWeight: '800',
    color: Palette.terracotta,
    textTransform: 'uppercase',
  },
  storeOriginName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  storeOriginDistance: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  storeVisitPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.terracottaLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
  },
  storeVisitText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  descSection: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  descTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 6,
  },
  descText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    lineHeight: 18,
  },
  highlightsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  highlightItem: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  highlightText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.charcoal,
    textAlign: 'center',
  },
  relatedSection: {
    marginTop: 18,
    paddingHorizontal: 16,
  },
  relatedHeader: {
    marginBottom: 10,
  },
  relatedTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  relatedSub: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
  },
  relatedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  relatedItemWrapper: {
    width: '48.5%',
    marginBottom: 12,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Palette.white,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityCol: {
    flex: 1,
  },
  buyNowBtn: {
    flex: 1,
    backgroundColor: Palette.charcoal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.button,
    gap: 6,
  },
  buyNowText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
