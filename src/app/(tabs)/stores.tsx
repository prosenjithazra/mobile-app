import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search as SearchIcon,
  Filter,
  MapPin,
  Clock,
  Star,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { NearbyStoreCard } from '@/components/home/NearbyStoreCard';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { Store } from '@/types';

export default function StoresScreen() {
  const router = useRouter();
  const { stores, currentLocation, cartItemCount } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'open' | 'fast' | 'topRated'>('all');

  // Filter stores
  const filteredStores = stores.filter((store) => {
    const matchesSearch =
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.bengaliName.includes(searchQuery) ||
      store.neighbourhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.categoryTags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedFilter === 'open') return store.isOpen;
    if (selectedFilter === 'fast') return parseInt(store.deliveryTimeMin, 10) <= 25;
    if (selectedFilter === 'topRated') return store.rating >= 4.8;

    return true;
  });

  const handleSelectStore = (store: Store) => {
    router.push(`/stores/${store.id}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Kolkata Stores</Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push('/location')}
            style={styles.locationRow}>
            <MapPin size={12} color={Palette.terracotta} />
            <Text style={styles.locationText} numberOfLines={1}>
              {currentLocation.name}
            </Text>
            <ChevronDown size={12} color={Palette.charcoalMuted} />
          </TouchableOpacity>
        </View>

        <View style={styles.shopCountPill}>
          <Text style={styles.shopCountText}>{stores.length} Verified Shops</Text>
        </View>
      </View>

      {/* Search Input */}
      <View style={styles.searchBar}>
        <SearchIcon size={17} color={Palette.charcoalSubtle} />
        <TextInput
          placeholder="Search by store name, area or staple..."
          placeholderTextColor={Palette.charcoalSubtle}
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filtersContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('all')}
            style={[styles.filterChip, selectedFilter === 'all' && styles.filterChipActive]}>
            <Text
              style={[
                styles.filterText,
                selectedFilter === 'all' && styles.filterTextActive,
              ]}>
              All Stores ({stores.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('open')}
            style={[styles.filterChip, selectedFilter === 'open' && styles.filterChipActive]}>
            <View style={styles.greenDot} />
            <Text
              style={[
                styles.filterText,
                selectedFilter === 'open' && styles.filterTextActive,
              ]}>
              Open Now ({stores.filter((s) => s.isOpen).length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('fast')}
            style={[styles.filterChip, selectedFilter === 'fast' && styles.filterChipActive]}>
            <Clock size={12} color={selectedFilter === 'fast' ? Palette.white : Palette.terracotta} />
            <Text
              style={[
                styles.filterText,
                selectedFilter === 'fast' && styles.filterTextActive,
              ]}>
              Under 25 mins
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('topRated')}
            style={[styles.filterChip, selectedFilter === 'topRated' && styles.filterChipActive]}>
            <Star size={12} color={selectedFilter === 'topRated' ? Palette.white : '#F59E0B'} fill={selectedFilter === 'topRated' ? Palette.white : '#F59E0B'} />
            <Text
              style={[
                styles.filterText,
                selectedFilter === 'topRated' && styles.filterTextActive,
              ]}>
              Rating 4.8+
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Stores List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 68 : 16 },
        ]}>
        {filteredStores.map((store) => (
          <NearbyStoreCard
            key={store.id}
            store={store}
            onPress={() => handleSelectStore(store)}
            horizontal={false}
          />
        ))}

        {filteredStores.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No stores matched your filters</Text>
            <Text style={styles.emptySub}>
              Try clearing filters or search for another neighbourhood in Kolkata.
            </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoalMuted,
    maxWidth: 160,
  },
  shopCountPill: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  shopCountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoalMuted,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    marginHorizontal: 16,
    marginTop: 12,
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
    fontSize: 13.5,
    color: Palette.charcoal,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  filtersContainer: {
    marginVertical: 10,
  },
  filtersScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 6,
  },
  filterChipActive: {
    backgroundColor: Palette.charcoal,
    borderColor: Palette.charcoal,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Palette.success,
  },
  filterText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  filterTextActive: {
    color: Palette.white,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  emptySub: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    textAlign: 'center',
  },
});
