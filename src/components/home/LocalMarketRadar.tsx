import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  MapPin,
  Compass,
  ArrowRight,
  Clock,
  Sparkles,
  ShieldCheck,
  Star,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { Store } from '@/types';

interface LocalMarketRadarProps {
  stores: Store[];
  currentNeighbourhood: string;
  onSelectStore: (store: Store) => void;
  onExploreAll: () => void;
}

export const LocalMarketRadar: React.FC<LocalMarketRadarProps> = ({
  stores,
  currentNeighbourhood,
  onSelectStore,
  onExploreAll,
}) => {
  const [activeStoreId, setActiveStoreId] = useState<string>(stores[0]?.id || 'maa-durga-stores');

  const selectedStore = stores.find((s) => s.id === activeStoreId) || stores[0];

  // Node positions on the stylized radar plane
  const nodes = [
    { store: stores[0], top: '22%', left: '16%', labelSide: 'bottom' }, // Maa Durga
    { store: stores[1], top: '16%', left: '68%', labelSide: 'bottom' }, // Saha Store
    { store: stores[2], top: '56%', left: '12%', labelSide: 'top' },    // Fresh Basket
    { store: stores[3], top: '54%', left: '74%', labelSide: 'top' },    // Ghosh Dairy
    { store: stores[4], top: '36%', left: '46%', labelSide: 'right' },  // Annapurna
    { store: stores[8], top: '78%', left: '44%', labelSide: 'top' },    // Dutta Greens
  ].filter((item) => item.store);

  return (
    <View style={[styles.container, Shadows.card]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <View style={styles.radarIconBox}>
            <Compass size={18} color={Palette.terracotta} strokeWidth={2.5} />
          </View>
          <View>
            <Text style={styles.sectionTitle}>Your Local Market</Text>
            <Text style={styles.sectionSubtitle}>আপনার পাড়ার সব পরিচিত দোকান</Text>
          </View>
        </View>

        <View style={styles.liveBeacon}>
          <View style={styles.pulseDot} />
          <Text style={styles.liveText}>{stores.length} Shops Live</Text>
        </View>
      </View>

      {/* Stylized Radar Constellation Canvas */}
      <View style={styles.radarCanvas}>
        {/* Concentric Neighbourhood Distance Rings */}
        <View style={styles.outerRing} />
        <View style={styles.middleRing} />
        <View style={styles.innerRing} />
        <View style={styles.gridLineHorizontal} />
        <View style={styles.gridLineVertical} />

        {/* Center User Pin */}
        <View style={styles.userCenterPin}>
          <View style={styles.userPulseRing} />
          <View style={styles.userPinDot}>
            <MapPin size={12} color={Palette.white} strokeWidth={3} />
          </View>
          <Text style={styles.youAreHereText}>You</Text>
        </View>

        {/* Distance Range Markers */}
        <Text style={styles.distanceTag05}>0.5 km</Text>
        <Text style={styles.distanceTag10}>1.2 km</Text>

        {/* Store Nodes */}
        {nodes.map(({ store, top, left, labelSide }) => {
          if (!store) return null;
          const isSelected = store.id === activeStoreId;

          return (
            <TouchableOpacity
              key={store.id}
              activeOpacity={0.8}
              onPress={() => setActiveStoreId(store.id)}
              style={[
                styles.storeNode,
                { top: top as any, left: left as any },
                isSelected && styles.storeNodeSelected,
              ]}>
              <View
                style={[
                  styles.nodeDot,
                  isSelected ? styles.nodeDotActive : styles.nodeDotDefault,
                ]}>
                <Image source={{ uri: store.avatarUrl }} style={styles.nodeAvatar} />
              </View>

              <View
                style={[
                  styles.nodeLabelBox,
                  isSelected ? styles.nodeLabelBoxActive : styles.nodeLabelBoxDefault,
                  labelSide === 'top' && { bottom: 32 },
                  labelSide === 'bottom' && { top: 32 },
                  labelSide === 'right' && { left: 32, top: 4 },
                ]}>
                <Text
                  style={[
                    styles.nodeLabelText,
                    isSelected && { color: Palette.terracottaDark, fontWeight: '800' },
                  ]}
                  numberOfLines={1}>
                  {store.name.split(' ')[0]}
                </Text>
                <Text style={styles.nodeDistanceText}>{store.distanceKm} km</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Selected Store Preview Interactive Card */}
      {selectedStore && (
        <View style={[styles.previewCard, Shadows.soft]}>
          <Image source={{ uri: selectedStore.bannerUrl }} style={styles.previewBanner} />
          <View style={styles.previewContent}>
            <View style={styles.previewTopRow}>
              <View style={styles.previewNameColumn}>
                <Text style={styles.previewName} numberOfLines={1}>
                  {selectedStore.name}
                </Text>
                <Text style={styles.previewBengali}>{selectedStore.bengaliName}</Text>
              </View>
              <View style={styles.previewRatingBox}>
                <Star size={11} color={Palette.mustardDark} fill={Palette.mustardDark} />
                <Text style={styles.previewRatingText}>{selectedStore.rating}</Text>
              </View>
            </View>

            <Text style={styles.previewStory} numberOfLines={2}>
              "{selectedStore.ownerStory}"
            </Text>

            <View style={styles.previewMetaRow}>
              <View style={styles.metaItem}>
                <Clock size={12} color={Palette.charcoalMuted} />
                <Text style={styles.metaText}>{selectedStore.deliveryTimeMin}</Text>
              </View>
              <View style={styles.metaDivider} />
              <View style={styles.metaItem}>
                <MapPin size={12} color={Palette.charcoalMuted} />
                <Text style={styles.metaText}>{selectedStore.distanceKm} km from you</Text>
              </View>
              <View style={styles.metaDivider} />
              <Text style={styles.metaItemTag}>{selectedStore.categoryTags[0]}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => onSelectStore(selectedStore)}
              style={styles.visitStoreButton}>
              <Text style={styles.visitStoreText} numberOfLines={1}>
                Visit {selectedStore.name}
              </Text>
              <ArrowRight size={14} color={Palette.white} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Explore Neighbourhood Button */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onExploreAll}
        style={styles.exploreNeighbourhoodBtn}>
        <View style={styles.exploreBtnLeft}>
          <Sparkles size={14} color={Palette.terracotta} />
          <Text style={styles.exploreNeighbourhoodText} numberOfLines={1}>
            Explore all {stores.length} shops in {currentNeighbourhood.split(',')[0]}
          </Text>
        </View>
        <ArrowRight size={14} color={Palette.charcoal} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAF7F0',
    borderRadius: Radius.card,
    marginHorizontal: 14,
    marginVertical: 4,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E6DEC9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  radarIconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Palette.terracottaLight,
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
  liveBeacon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 5,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Palette.sage,
  },
  liveText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.sage,
  },
  radarCanvas: {
    height: 180,
    backgroundColor: '#F3EDE2',
    borderRadius: Radius.card,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2D7C3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1.5,
    borderColor: 'rgba(200, 75, 49, 0.16)',
    borderStyle: 'dashed',
  },
  middleRing: {
    position: 'absolute',
    width: 175,
    height: 175,
    borderRadius: 87.5,
    borderWidth: 1.5,
    borderColor: 'rgba(200, 75, 49, 0.24)',
  },
  innerRing: {
    position: 'absolute',
    width: 95,
    height: 95,
    borderRadius: 47.5,
    borderWidth: 1.5,
    borderColor: 'rgba(200, 75, 49, 0.32)',
  },
  gridLineHorizontal: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(180, 160, 140, 0.25)',
  },
  gridLineVertical: {
    position: 'absolute',
    height: '100%',
    width: 1,
    backgroundColor: 'rgba(180, 160, 140, 0.25)',
  },
  userCenterPin: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  userPulseRing: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(200, 75, 49, 0.22)',
  },
  userPinDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Palette.white,
  },
  youAreHereText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '800',
    color: Palette.terracottaDark,
    marginTop: 2,
  },
  distanceTag05: {
    position: 'absolute',
    top: '31%',
    right: '33%',
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    color: Palette.charcoalSubtle,
    fontWeight: '700',
  },
  distanceTag10: {
    position: 'absolute',
    top: '11%',
    right: '21%',
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    color: Palette.charcoalSubtle,
    fontWeight: '700',
  },
  storeNode: {
    position: 'absolute',
    zIndex: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeNodeSelected: {
    zIndex: 30,
    transform: [{ scale: 1.15 }],
  },
  nodeDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeDotDefault: {
    borderColor: Palette.charcoalMuted,
    backgroundColor: Palette.white,
  },
  nodeDotActive: {
    borderColor: Palette.terracotta,
    backgroundColor: Palette.terracottaLight,
    borderWidth: 2.5,
  },
  nodeAvatar: {
    width: '100%',
    height: '100%',
  },
  nodeLabelBox: {
    position: 'absolute',
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 6,
    alignItems: 'center',
    minWidth: 54,
  },
  nodeLabelBoxDefault: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderWidth: 1,
    borderColor: '#DFD8CC',
  },
  nodeLabelBoxActive: {
    backgroundColor: Palette.terracottaLight,
    borderWidth: 1,
    borderColor: Palette.terracotta,
  },
  nodeLabelText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  nodeDistanceText: {
    fontFamily: Typography.fontFamily,
    fontSize: 8.5,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  previewCard: {
    backgroundColor: Palette.white,
    borderRadius: Radius.card,
    marginTop: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  previewBanner: {
    width: '100%',
    height: 65,
  },
  previewContent: {
    padding: 10,
  },
  previewTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 3,
  },
  previewNameColumn: {
    flex: 1,
  },
  previewName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  previewBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  previewRatingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: Radius.xs,
    gap: 3,
  },
  previewRatingText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  previewStory: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    fontStyle: 'italic',
    lineHeight: 15,
    marginVertical: 4,
  },
  previewMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginVertical: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  metaDivider: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Palette.borderStrong,
  },
  metaItemTag: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Palette.terracotta,
    fontWeight: '700',
  },
  visitStoreButton: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: Radius.button,
    marginTop: 6,
    gap: 6,
  },
  visitStoreText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontWeight: '800',
    fontSize: 13,
  },
  exploreNeighbourhoodBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ECE3D0',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: Radius.button,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#DFD5C0',
  },
  exploreBtnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    paddingRight: 8,
  },
  exploreNeighbourhoodText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.charcoal,
    flex: 1,
  },
});
