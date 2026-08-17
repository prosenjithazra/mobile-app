import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Tag, Copy, Sparkles, Check } from 'lucide-react-native';
import { OFFERS } from '@/data/offers';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { Offer } from '@/types';

interface OffersCarouselProps {
  onSelectOffer?: (offer: Offer) => void;
}

export const OffersCarousel: React.FC<OffersCarouselProps> = ({ onSelectOffer }) => {
  const { appliedCoupon, applyCoupon } = useApp();

  const handleApplyOffer = (offer: Offer) => {
    if (appliedCoupon?.id === offer.id) {
      applyCoupon(null);
    } else {
      applyCoupon(offer);
    }
    onSelectOffer?.(offer);
  };

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <View style={styles.tagIconBox}>
            <Tag size={15} color={Palette.terracotta} />
          </View>
          <View>
            <Text style={styles.sectionTitle}>Exclusive Paara Deals</Text>
            <Text style={styles.sectionSubtitle}>আপনার জন্য বিশেষ অফার ও কুপন</Text>
          </View>
        </View>

        <View style={styles.viewAllTag}>
          <Sparkles size={11} color={Palette.mustardDark} />
          <Text style={styles.viewAllText}>10 Live Coupons</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {OFFERS.map((offer) => {
          const isApplied = appliedCoupon?.id === offer.id;

          return (
            <View
              key={offer.id}
              style={[
                styles.offerCard,
                { backgroundColor: offer.color },
                Shadows.soft,
              ]}>
              {/* Decorative background circle */}
              <View style={styles.decorCircle} />

              <View style={styles.cardHeader}>
                <View style={styles.discountAmountBox}>
                  <Text style={styles.discountAmountText}>{offer.discountAmount}</Text>
                </View>
                <Text style={styles.expiresText}>{offer.expiresText}</Text>
              </View>

              <Text style={styles.offerSubtitle} numberOfLines={2}>
                {offer.subtitle}
              </Text>

              <View style={styles.footerRow}>
                <View style={styles.codePill}>
                  <Text style={styles.codeText}>{offer.code}</Text>
                </View>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => handleApplyOffer(offer)}
                  style={[
                    styles.applyBtn,
                    isApplied && styles.applyBtnActive,
                  ]}>
                  {isApplied ? (
                    <>
                      <Check size={12} color={Palette.white} strokeWidth={3} />
                      <Text style={styles.applyBtnTextActive}>Applied</Text>
                    </>
                  ) : (
                    <>
                      <Copy size={11} color={Palette.charcoal} />
                      <Text style={styles.applyBtnText}>Apply</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tagIconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  sectionSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  viewAllTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.mustardLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    gap: 4,
  },
  viewAllText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  scrollContent: {
    paddingHorizontal: 12,
    gap: 10,
    paddingBottom: 6,
  },
  offerCard: {
    width: 220,
    borderRadius: Radius.card,
    padding: 12,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'space-between',
    minHeight: 125,
  },
  decorCircle: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    top: -40,
    right: -30,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discountAmountBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
  },
  discountAmountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    fontWeight: '900',
    color: Palette.white,
    letterSpacing: 0.5,
  },
  expiresText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '700',
  },
  offerSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.white,
    lineHeight: 16,
    fontWeight: '700',
    marginVertical: 6,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  codePill: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radius.xs,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderStyle: 'dashed',
  },
  codeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.white,
    letterSpacing: 0.8,
  },
  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.xs,
    gap: 4,
  },
  applyBtnActive: {
    backgroundColor: Palette.charcoal,
  },
  applyBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  applyBtnTextActive: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.white,
  },
});
