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
  SlidersHorizontal,
  ArrowUpDown,
  ShoppingBag,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PopularProductCard } from '@/components/home/PopularProductCard';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { CustomerBottomBar } from '@/components/navigation/CustomerBottomBar';
import { CATEGORIES } from '@/data/categories';
import { Product } from '@/types';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, cartItemCount } = useApp();

  const category = CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  const [sortBy, setSortBy] = useState<'popular' | 'priceLow' | 'priceHigh'>('popular');

  // Filter products by category
  let categoryProducts = products.filter(
    (p) => p.categoryId === category.id || p.categoryName.toLowerCase().includes(category.name.toLowerCase().split(' ')[0])
  );

  // Fallback to show items if subset is small in mock
  if (categoryProducts.length === 0) {
    categoryProducts = products.slice(0, 6);
  }

  // Sort
  if (sortBy === 'priceLow') {
    categoryProducts = [...categoryProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceHigh') {
    categoryProducts = [...categoryProducts].sort((a, b) => b.price - a.price);
  }

  const handleSelectProduct = (product: Product) => {
    router.push(`/products/${product.id}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.backBtn}>
          <ArrowLeft size={20} color={Palette.charcoal} />
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.headerTitle}>{category.name}</Text>
          <Text style={styles.headerSubtitle}>{category.bengaliName}</Text>
        </View>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 68 : 16 },
        ]}>
        {/* Category Hero Banner */}
        <View style={[styles.heroCard, { backgroundColor: category.accentColor + '18' }]}>
          <View style={styles.heroTextCol}>
            <Text style={styles.heroTitle}>{category.name}</Text>
            <Text style={styles.heroSub}>{category.bengaliName}</Text>
            <Text style={styles.heroItemsCount}>
              {categoryProducts.length} local items available from Kolkata shops
            </Text>
          </View>
          <Image source={{ uri: category.imageUrl }} style={styles.heroImage} />
        </View>

        {/* Sort & Filter Bar */}
        <View style={styles.sortBar}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSortBy('popular')}
            style={[styles.sortPill, sortBy === 'popular' && styles.sortPillActive]}>
            <Text style={[styles.sortText, sortBy === 'popular' && styles.sortTextActive]}>
              Most Popular
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSortBy('priceLow')}
            style={[styles.sortPill, sortBy === 'priceLow' && styles.sortPillActive]}>
            <Text style={[styles.sortText, sortBy === 'priceLow' && styles.sortTextActive]}>
              Price: Low to High
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSortBy('priceHigh')}
            style={[styles.sortPill, sortBy === 'priceHigh' && styles.sortPillActive]}>
            <Text style={[styles.sortText, sortBy === 'priceHigh' && styles.sortTextActive]}>
              Price: High to Low
            </Text>
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View style={styles.productsGrid}>
          {categoryProducts.map((product) => (
            <View key={product.id} style={styles.gridItemWrapper}>
              <PopularProductCard
                product={product}
                onPress={() => handleSelectProduct(product)}
                width="100%"
              />
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Floating Cart Bar */}
      <FloatingCartBar
        onPress={() => router.push('/cart')}
        bottom={Platform.select({ ios: 90, default: 72 })}
      />

      {/* Persistent Customer Bottom Bar */}
      <CustomerBottomBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 16,
  },
  heroCard: {
    borderRadius: Radius.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  heroTextCol: {
    flex: 1,
    paddingRight: 10,
  },
  heroTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  heroSub: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  heroItemsCount: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 6,
  },
  heroImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  sortBar: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  sortPill: {
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  sortPillActive: {
    backgroundColor: Palette.terracotta,
    borderColor: Palette.terracotta,
  },
  sortText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  sortTextActive: {
    color: Palette.white,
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
