import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Clock, MapPin, ArrowRight, ShieldCheck, Star } from 'lucide-react-native';
import { Store } from '@/types';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';

interface NearbyStoreCardProps {
  store: Store;
  onPress: () => void;
  horizontal?: boolean;
}

export const NearbyStoreCard: React.FC<NearbyStoreCardProps> = ({
  store,
  onPress,
  horizontal = true,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.cardContainer,
        horizontal ? styles.horizontalCard : styles.verticalCard,
        Shadows.soft,
      ]}>
      {/* Banner / Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: store.bannerUrl }} style={styles.bannerImage} resizeMode="cover" />

        {/* Open/Closed Badge */}
        <View
          style={[
            styles.statusBadge,
            store.isOpen ? styles.statusOpen : styles.statusClosed,
          ]}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: store.isOpen ? Palette.success : Palette.danger },
            ]}
          />
          <Text
            style={[
              styles.statusText,
              { color: store.isOpen ? Palette.success : Palette.danger },
            ]}>
            {store.isOpen ? 'Open Now' : 'Closed'}
          </Text>
        </View>

        {/* Rating Pill */}
        <View style={styles.ratingPill}>
          <Star size={11} color={Palette.mustardDark} fill={Palette.mustardDark} />
          <Text style={styles.ratingText}>{store.rating}</Text>
          <Text style={styles.reviewCountText}>({store.reviewCount})</Text>
        </View>

        {/* Shopkeeper Mini Avatar */}
        <View style={styles.avatarPill}>
          <Image source={{ uri: store.avatarUrl }} style={styles.avatarImage} />
        </View>
      </View>

      {/* Details Content */}
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.nameBlock}>
            <Text style={styles.storeName} numberOfLines={1}>
              {store.name}
            </Text>
            <Text style={styles.bengaliName} numberOfLines={1}>
              {store.bengaliName}
            </Text>
          </View>
        </View>

        {/* Category Tags */}
        <Text style={styles.categoryTagsText} numberOfLines={1}>
          {store.categoryTags.join(' • ')}
        </Text>

        {/* Distance & Delivery Time */}
        <View style={styles.metaRow}>
          <View style={styles.metaBadge}>
            <MapPin size={11} color={Palette.charcoalMuted} />
            <Text style={styles.metaText}>{store.distanceKm} km</Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaBadge}>
            <Clock size={11} color={Palette.terracotta} />
            <Text style={[styles.metaText, { color: Palette.terracotta, fontWeight: '700' }]}>
              {store.deliveryTimeMin}
            </Text>
          </View>
        </View>

        {/* Free Delivery Bar */}
        <View style={styles.offerTagRow}>
          <ShieldCheck size={12} color={Palette.sage} />
          <Text style={styles.offerTagText}>
            Free delivery above ₹{store.freeDeliveryAbove}
          </Text>
        </View>

        {/* Visit Store Button */}
        <View style={styles.actionRow}>
          <View style={styles.visitButton}>
            <Text style={styles.visitButtonText}>Visit Store</Text>
            <ArrowRight size={13} color={Palette.terracotta} strokeWidth={2.5} />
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
  horizontalCard: {
    width: 255,
  },
  verticalCard: {
    width: '100%',
    marginBottom: 14,
  },
  imageContainer: {
    height: 120,
    width: '100%',
    position: 'relative',
    backgroundColor: Palette.sandBg,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  statusBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 4,
  },
  statusOpen: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
  },
  statusClosed: {
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
  },
  ratingPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 3,
  },
  ratingText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  reviewCountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: Palette.charcoalSubtle,
    fontWeight: '600',
  },
  avatarPill: {
    position: 'absolute',
    bottom: -10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    borderWidth: 2,
    borderColor: Palette.white,
    overflow: 'hidden',
    backgroundColor: Palette.sandBg,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 12,
    paddingTop: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  nameBlock: {
    flex: 1,
  },
  storeName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  bengaliName: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  categoryTagsText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginVertical: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    marginBottom: 6,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    fontWeight: '600',
  },
  metaDivider: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Palette.borderStrong,
  },
  offerTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  offerTagText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.sageDark,
  },
  actionRow: {
    marginTop: 2,
  },
  visitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    borderRadius: Radius.button,
    backgroundColor: Palette.terracottaLight,
    borderWidth: 1,
    borderColor: 'rgba(200, 75, 49, 0.25)',
    gap: 5,
  },
  visitButtonText: {
    fontFamily: Typography.fontFamily,
    color: Palette.terracotta,
    fontSize: 12.5,
    fontWeight: '800',
  },
});
