import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search as SearchIcon,
  X,
  Clock,
  TrendingUp,
  Store as StoreIcon,
  ArrowRight,
  Sparkles,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PopularProductCard } from '@/components/home/PopularProductCard';
import { NearbyStoreCard } from '@/components/home/NearbyStoreCard';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { Product, Store } from '@/types';

export default function SearchScreen() {
  const router = useRouter();
  const { products, stores, cartItemCount } = useApp();
  const [query, setQuery] = useState('');

  const recentSearches = [
    'Gobindobhog Rice',
    'Fortune Mustard Oil',
    'Jharna Ghee',
    'Mishti Doi',
    'Maa Durga Stores',
  ];

  const trendingTags = [
    'Sundarban Honey',
    'Gondhoraj Lebu',
    'Nolen Gur',
    'Fresh Fish',
    'Mother Dairy Milk',
    'Bandel Cheese',
  ];

  // Live filter results
  const filteredProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.bengaliName.includes(query) ||
          p.categoryName.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredStores = query.trim()
    ? stores.filter(
        (s) =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.bengaliName.includes(query) ||
          s.neighbourhood.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelectProduct = (product: Product) => {
    router.push(`/products/${product.id}`);
  };

  const handleSelectStore = (store: Store) => {
    router.push(`/stores/${store.id}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Header */}
      <View style={styles.header}>
        <View style={styles.searchBarContainer}>
          <SearchIcon size={18} color={Palette.charcoalSubtle} />
          <TextInput
            placeholder="Search groceries, brands, stores..."
            placeholderTextColor={Palette.charcoalSubtle}
            value={query}
            onChangeText={setQuery}
            autoFocus={false}
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setQuery('')}
              style={styles.clearBtn}>
              <X size={15} color={Palette.charcoalMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 68 : 16 },
        ]}>
        {query.trim().length === 0 ? (
          // Default State: Recent & Trending
          <View style={styles.initialStateContainer}>
            {/* Recent Searches */}
            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <Clock size={14} color={Palette.charcoalMuted} />
                <Text style={styles.sectionTitle}>Recent Searches</Text>
              </View>
              <View style={styles.chipsWrap}>
                {recentSearches.map((term, index) => (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.75}
                    onPress={() => setQuery(term)}
                    style={styles.searchChip}>
                    <Text style={styles.chipText}>{term}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Trending in Kolkata */}
            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <TrendingUp size={14} color={Palette.terracotta} />
                <Text style={styles.sectionTitle}>Trending in Kolkata</Text>
              </View>
              <View style={styles.chipsWrap}>
                {trendingTags.map((tag, index) => (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.75}
                    onPress={() => setQuery(tag)}
                    style={[styles.searchChip, styles.trendingChip]}>
                    <Sparkles size={11} color={Palette.mustardDark} />
                    <Text style={[styles.chipText, styles.trendingChipText]}>{tag}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Quick Browse Stores Banner */}
            <View style={[styles.exploreBanner, Shadows.soft]}>
              <StoreIcon size={24} color={Palette.terracotta} />
              <View style={styles.exploreBannerTextCol}>
                <Text style={styles.exploreBannerTitle}>Looking for a specific store?</Text>
                <Text style={styles.exploreBannerSub}>
                  Explore all verified neighbourhood shops in Kolkata.
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push('/(tabs)/stores')}
                style={styles.exploreBtn}>
                <ArrowRight size={16} color={Palette.white} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          // Active Search Results State
          <View style={styles.resultsContainer}>
            {/* Matching Stores Section (if any) */}
            {filteredStores.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.resultsSectionTitle}>
                  Matching Stores ({filteredStores.length})
                </Text>
                <View style={styles.storeResultsList}>
                  {filteredStores.map((store) => (
                    <NearbyStoreCard
                      key={store.id}
                      store={store}
                      onPress={() => handleSelectStore(store)}
                      horizontal={false}
                    />
                  ))}
                </View>
              </View>
            )}

            {/* Matching Products Section */}
            <View style={styles.section}>
              <Text style={styles.resultsSectionTitle}>
                Matching Items ({filteredProducts.length})
              </Text>

              {filteredProducts.length > 0 ? (
                <View style={styles.productsGrid}>
                  {filteredProducts.map((product) => (
                    <View key={product.id} style={styles.gridItemWrapper}>
                      <PopularProductCard
                        product={product}
                        onPress={() => handleSelectProduct(product)}
                        width="100%"
                      />
                    </View>
                  ))}
                </View>
              ) : (
                filteredStores.length === 0 && (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>No items found for "{query}"</Text>
                    <Text style={styles.emptySub}>
                      Try checking your spelling or search for common Kolkata staples like 'Gobindobhog', 'Mustard Oil', or 'Mishti Doi'.
                    </Text>
                  </View>
                )
              )}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Floating Cart Bar */}
      <FloatingCartBar onPress={() => router.push('/cart')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    color: Palette.charcoal,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  clearBtn: {
    padding: 4,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  initialStateContainer: {
    gap: 20,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  searchChip: {
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    borderColor: '#FDE68A',
    gap: 4,
  },
  chipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  trendingChipText: {
    color: Palette.mustardDark,
  },
  exploreBanner: {
    backgroundColor: '#FAF5ED',
    borderRadius: Radius.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE5D0',
    gap: 12,
  },
  exploreBannerTextCol: {
    flex: 1,
  },
  exploreBannerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  exploreBannerSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  exploreBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsContainer: {
    gap: 14,
  },
  resultsSectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 10,
  },
  storeResultsList: {
    gap: 10,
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  emptySub: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
  },
});
