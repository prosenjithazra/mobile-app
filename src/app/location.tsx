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
  X,
  MapPin,
  Search,
  Check,
  Compass,
  Navigation,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { LOCATIONS } from '@/data/locations';
import { LocationItem } from '@/types';

export default function LocationScreen() {
  const router = useRouter();
  const { currentLocation, setCurrentLocation } = useApp();
  const [search, setSearch] = useState('');

  const filteredLocations = LOCATIONS.filter(
    (loc) =>
      loc.name.toLowerCase().includes(search.toLowerCase()) ||
      loc.bengaliName.includes(search) ||
      loc.zone.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectLocation = (loc: LocationItem) => {
    setCurrentLocation(loc);
    router.back();
  };

  const handleUseCurrentLocation = () => {
    // Select first location as GPS simulated match
    setCurrentLocation(LOCATIONS[0]);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.closeBtn}>
          <X size={20} color={Palette.charcoal} />
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.headerTitle}>Select Neighbourhood</Text>
          <Text style={styles.headerSubtitle}>আপনার পাড়া নির্বাচন করুন</Text>
        </View>

        <View style={{ width: 36 }} />
      </View>

      {/* GPS Current Location Quick Button */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handleUseCurrentLocation}
        style={[styles.gpsBtn, Shadows.soft]}>
        <View style={styles.gpsIconBox}>
          <Navigation size={16} color={Palette.terracotta} />
        </View>
        <View style={styles.gpsTextCol}>
          <Text style={styles.gpsTitle}>Use Current Location (GPS)</Text>
          <Text style={styles.gpsSubtitle}>
            Auto-detect your Kolkata neighbourhood
          </Text>
        </View>
      </TouchableOpacity>

      {/* Search Input */}
      <View style={styles.searchBar}>
        <Search size={18} color={Palette.charcoalSubtle} />
        <TextInput
          placeholder="Search Kolkata area or zone (e.g. New Town, Salt Lake)..."
          placeholderTextColor={Palette.charcoalSubtle}
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Neighbourhood List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionHeading}>Popular Kolkata Neighbourhoods</Text>

        <View style={styles.locationsList}>
          {filteredLocations.map((loc) => {
            const isSelected = loc.id === currentLocation.id;

            return (
              <TouchableOpacity
                key={loc.id}
                activeOpacity={0.8}
                onPress={() => handleSelectLocation(loc)}
                style={[
                  styles.locationCard,
                  isSelected && styles.locationCardSelected,
                  Shadows.soft,
                ]}>
                <View
                  style={[
                    styles.pinBox,
                    isSelected && styles.pinBoxSelected,
                  ]}>
                  <MapPin
                    size={16}
                    color={isSelected ? Palette.white : Palette.terracotta}
                  />
                </View>

                <View style={styles.locInfoCol}>
                  <View style={styles.locNameRow}>
                    <Text
                      style={[
                        styles.locName,
                        isSelected && { color: Palette.terracottaDark, fontWeight: '800' },
                      ]}>
                      {loc.name}
                    </Text>
                    <Text style={styles.locZone}>{loc.zone}</Text>
                  </View>

                  <Text style={styles.locBengali}>{loc.bengaliName}</Text>

                  <View style={styles.activeStoresBadge}>
                    <Compass size={11} color={Palette.sage} />
                    <Text style={styles.activeStoresText}>
                      {loc.activeStoresCount} local shops deliver in 25 mins
                    </Text>
                  </View>
                </View>

                {isSelected && (
                  <View style={styles.checkCircle}>
                    <Check size={13} color={Palette.white} strokeWidth={3} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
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
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
  gpsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracottaLight,
    marginHorizontal: 16,
    marginTop: 14,
    padding: 12,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: 'rgba(200, 75, 49, 0.25)',
    gap: 12,
  },
  gpsIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gpsTextCol: {
    flex: 1,
  },
  gpsTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '800',
    color: Palette.terracottaDark,
  },
  gpsSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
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
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 12,
  },
  locationsList: {
    gap: 10,
  },
  locationCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 12,
  },
  locationCardSelected: {
    borderColor: Palette.terracotta,
    backgroundColor: '#FDF7F4',
  },
  pinBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinBoxSelected: {
    backgroundColor: Palette.terracotta,
  },
  locInfoCol: {
    flex: 1,
  },
  locNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locName: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  locZone: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
    fontWeight: '600',
  },
  locBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  activeStoresBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  activeStoresText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.sage,
    fontWeight: '700',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
