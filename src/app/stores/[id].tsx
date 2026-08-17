import React, { useState } from 'react';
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
  Share2,
  Heart,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Info,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PopularProductCard } from '@/components/home/PopularProductCard';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { CustomerBottomBar } from '@/components/navigation/CustomerBottomBar';
import { STORES } from '@/data/stores';
import { Product } from '@/types';

export default function StoreDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { stores, products, cartItemCount } = useApp();

  const store = stores.find((s) => s.id === id) || STORES[0];

  const storeCategories = ['All Items', ...store.categoryTags];
  const [selectedCat, setSelectedCat] = useState('All Items');

  // Filter products for this store
  const storeProducts = products.filter((p) => {
    if (p.storeId === store.id) {
      if (selectedCat === 'All Items') return true;
      return p.categoryName.toLowerCase().includes(selectedCat.toLowerCase());
    }
    if (selectedCat === 'All Items') return true;
    return p.categoryName.toLowerCase().includes(selectedCat.toLowerCase());
  });

  const handleSelectProduct = (product: Product) => {
    router.push(`/products/${product.id}`);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 68 : 16 },
        ]}>
        {/* Top Banner Image with Floating Actions */}
        <View style={styles.bannerContainer}>
          <Image source={{ uri: store.bannerUrl }} style={styles.bannerImage} resizeMode="cover" />
          <View style={styles.bannerGradient} />

          <SafeAreaView style={styles.bannerNavRow} edges={['top']}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.back()}
              style={styles.navIconBtn}>
              <ArrowLeft size={20} color={Palette.charcoal} />
            </TouchableOpacity>

            <View style={styles.navRightRow}>
              <TouchableOpacity activeOpacity={0.8} style={styles.navIconBtn}>
                <Share2 size={18} color={Palette.charcoal} />
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.8} style={styles.navIconBtn}>
                <Heart size={18} color={Palette.charcoal} />
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>

        {/* Store Header Info Card */}
        <View style={[styles.storeInfoCard, Shadows.card]}>
          {/* Shopkeeper Floating Avatar overlapping banner and card */}
          <View style={styles.ownerAvatarPill}>
            <Image source={{ uri: store.avatarUrl }} style={styles.ownerAvatarImg} />
          </View>

          <View style={styles.titleRow}>
            <View style={styles.titleCol}>
              <Text style={styles.storeName}>{store.name}</Text>
              <Text style={styles.bengaliName}>{store.bengaliName}</Text>
            </View>

            <View
              style={[
                styles.openBadge,
                store.isOpen ? styles.openBadgeActive : styles.openBadgeClosed,
              ]}>
              <View
                style={[
                  styles.openDot,
                  { backgroundColor: store.isOpen ? Palette.success : Palette.danger },
                ]}
              />
              <Text
                style={[
                  styles.openText,
                  { color: store.isOpen ? Palette.success : Palette.danger },
                ]}>
                {store.isOpen ? 'Open Now' : 'Closed'}
              </Text>
            </View>
          </View>

          {/* Ratings & Meta Chips */}
          <View style={styles.metaRow}>
            <View style={styles.ratingBox}>
              <Star size={13} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.ratingNumber}>{store.rating}</Text>
              <Text style={styles.ratingCount}>({store.reviewCount}+ reviews)</Text>
            </View>

            <View style={styles.metaChip}>
              <MapPin size={12} color={Palette.charcoalMuted} />
              <Text style={styles.metaChipText}>{store.distanceKm} km</Text>
            </View>

            <View style={styles.metaChip}>
              <Clock size={12} color={Palette.terracotta} />
              <Text style={[styles.metaChipText, { color: Palette.terracotta, fontWeight: '700' }]}>
                {store.deliveryTimeMin}
              </Text>
            </View>
          </View>

          {/* Shopkeeper Story */}
          <View style={styles.storyCard}>
            <View style={styles.storyHeader}>
              <Info size={13} color={Palette.mustardDark} />
              <Text style={styles.storyTitle}>Run by {store.ownerName} • Est. {store.establishedYear}</Text>
            </View>
            <Text style={styles.storyText}>"{store.ownerStory}"</Text>
          </View>

          {/* Address & Free Delivery Tag */}
          <View style={styles.addressRow}>
            <MapPin size={13} color={Palette.charcoalSubtle} />
            <Text style={styles.addressText} numberOfLines={2}>
              {store.address}
            </Text>
          </View>

          <View style={styles.freeDeliveryBanner}>
            <ShieldCheck size={14} color={Palette.sage} />
            <Text style={styles.freeDeliveryBannerText}>
              Free delivery on orders above ₹{store.freeDeliveryAbove}
            </Text>
          </View>
        </View>

        {/* Categories Tab Bar */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionHeading}>Store Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}>
            {storeCategories.map((cat, index) => {
              const isSelected = cat === selectedCat;

              return (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.8}
                  onPress={() => setSelectedCat(cat)}
                  style={[
                    styles.catChip,
                    isSelected && styles.catChipActive,
                  ]}>
                  <Text
                    style={[
                      styles.catChipText,
                      isSelected && styles.catChipTextActive,
                    ]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Products Grid (Two Column) */}
        <View style={styles.productsSection}>
          <Text style={styles.productsCount}>
            Showing {storeProducts.length} items from {store.name}
          </Text>

          <View style={styles.productsGrid}>
            {storeProducts.map((product) => (
              <View key={product.id} style={styles.gridItemWrapper}>
                <PopularProductCard
                  product={product}
                  onPress={() => handleSelectProduct(product)}
                  width="100%"
                />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Cart Bar */}
      <FloatingCartBar
        onPress={() => router.push('/cart')}
        bottom={Platform.select({ ios: 90, default: 72 })}
      />

      {/* Customer Bottom Navigation Bar */}
      <CustomerBottomBar activeTab="stores" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
  },
  bannerContainer: {
    height: 210,
    width: '100%',
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerGradient: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(26, 25, 24, 0.25)',
  },
  bannerNavRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    zIndex: 20,
  },
  navIconBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.soft,
  },
  navRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ownerAvatarPill: {
    position: 'absolute',
    top: -24,
    right: 14,
    width: 48,
    height: 48,
    borderRadius: Radius.sm,
    borderWidth: 2.5,
    borderColor: Palette.white,
    overflow: 'hidden',
    backgroundColor: Palette.sandBg,
    ...Shadows.card,
    zIndex: 10,
  },
  ownerAvatarImg: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingBottom: 16,
  },
  storeInfoCard: {
    backgroundColor: Palette.cardBg,
    marginHorizontal: 14,
    marginTop: -22,
    borderRadius: Radius.card,
    padding: 14,
    paddingTop: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    position: 'relative',
    zIndex: 5,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingRight: 52,
  },
  titleCol: {
    flex: 1,
  },
  storeName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 19,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  openBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 4,
    alignSelf: 'flex-start',
  },
  openBadgeActive: {
    backgroundColor: Palette.sageLight,
  },
  openBadgeClosed: {
    backgroundColor: Palette.dangerLight,
  },
  openDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  openText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    flexWrap: 'wrap',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 3,
  },
  ratingNumber: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  ratingCount: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Palette.charcoalMuted,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 3,
  },
  metaChipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  storyCard: {
    backgroundColor: '#FAF5EC',
    borderRadius: Radius.card,
    padding: 9,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#EFE5D0',
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  storyTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  storyText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    lineHeight: 15,
    fontStyle: 'italic',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 5,
    marginTop: 8,
  },
  addressText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    flex: 1,
    lineHeight: 14,
  },
  freeDeliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.xs,
    marginTop: 8,
  },
  freeDeliveryBannerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '700',
    color: Palette.sageDark,
  },
  categoriesSection: {
    marginTop: 10,
  },
  sectionHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  categoryScroll: {
    paddingHorizontal: 14,
    gap: 7,
    paddingBottom: 2,
  },
  catChip: {
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.button,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  catChipActive: {
    backgroundColor: Palette.terracotta,
    borderColor: Palette.terracotta,
  },
  catChipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  catChipTextActive: {
    color: Palette.white,
  },
  productsSection: {
    marginTop: 8,
    paddingHorizontal: 14,
  },
  productsCount: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    marginBottom: 8,
    fontWeight: '600',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItemWrapper: {
    width: '48.5%',
    marginBottom: 8,
  },
});
