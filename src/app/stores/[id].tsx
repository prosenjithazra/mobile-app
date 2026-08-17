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
import { STORES } from '@/data/stores';
import { Product } from '@/types';

export default function StoreDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { stores, products } = useApp();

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

        {/* Shopkeeper Floating Avatar */}
        <View style={styles.ownerAvatarPill}>
          <Image source={{ uri: store.avatarUrl }} style={styles.ownerAvatarImg} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Store Header Info Card */}
        <View style={[styles.storeInfoCard, Shadows.soft]}>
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
        bottom={Platform.select({ ios: 28, default: 20 })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
  },
  bannerContainer: {
    height: 190,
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
    bottom: -16,
    right: 18,
    width: 48,
    height: 48,
    borderRadius: Radius.sm,
    borderWidth: 2.5,
    borderColor: Palette.white,
    overflow: 'hidden',
    backgroundColor: Palette.sandBg,
    ...Shadows.card,
  },
  ownerAvatarImg: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  storeInfoCard: {
    backgroundColor: Palette.cardBg,
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleCol: {
    flex: 1,
  },
  storeName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 12.5,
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
    fontSize: 10.5,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
    flexWrap: 'wrap',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 7,
    paddingVertical: 3.5,
    borderRadius: Radius.xs,
    gap: 4,
  },
  ratingNumber: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  ratingCount: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 7,
    paddingVertical: 3.5,
    borderRadius: Radius.xs,
    gap: 4,
  },
  metaChipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  storyCard: {
    backgroundColor: '#FAF5EC',
    borderRadius: Radius.card,
    padding: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#EFE5D0',
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  storyTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  storyText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    lineHeight: 16,
    fontStyle: 'italic',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 10,
  },
  addressText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    flex: 1,
    lineHeight: 15,
  },
  freeDeliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: Radius.xs,
    marginTop: 10,
  },
  freeDeliveryBannerText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: Palette.sageDark,
  },
  categoriesSection: {
    marginTop: 16,
  },
  sectionHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 4,
  },
  catChip: {
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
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
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  catChipTextActive: {
    color: Palette.white,
  },
  productsSection: {
    marginTop: 12,
    paddingHorizontal: 16,
  },
  productsCount: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    marginBottom: 10,
    fontWeight: '600',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItemWrapper: {
    width: '48.5%',
    marginBottom: 12,
  },
});
