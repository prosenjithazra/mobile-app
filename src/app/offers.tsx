import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Tag, Copy, Check, Sparkles } from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { CustomerBottomBar } from '@/components/navigation/CustomerBottomBar';
import { useApp } from '@/context/AppContext';
import { OFFERS } from '@/data/offers';
import { Offer } from '@/types';

export default function OffersScreen() {
  const router = useRouter();
  const { appliedCoupon, applyCoupon, cartItemCount } = useApp();

  const handleApplyOffer = (offer: Offer) => {
    if (appliedCoupon?.id === offer.id) {
      applyCoupon(null);
      Alert.alert('Coupon Removed', 'Coupon code removed from your basket.');
    } else {
      applyCoupon(offer);
      Alert.alert('Coupon Applied 🎉', `Coupon "${offer.code}" has been applied to your basket!`);
    }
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
          <Text style={styles.headerTitle}>Offers & Coupons</Text>
          <Text style={styles.headerSubtitle}>বিশেষ ছাড় ও প্রোমোকোড</Text>
        </View>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 80 : 16 },
        ]}>
        {/* Top Banner */}
        <View style={[styles.topBanner, Shadows.soft]}>
          <Sparkles size={20} color={Palette.mustardDark} />
          <View style={{ flex: 1 }}>
            <Text style={styles.topBannerTitle}>Save up to ₹150 every week</Text>
            <Text style={styles.topBannerSub}>
              Direct subsidies supported by Kolkata local commerce initiatives.
            </Text>
          </View>
        </View>

        {/* Offers List */}
        <View style={styles.offersList}>
          {OFFERS.map((offer) => {
            const isApplied = appliedCoupon?.id === offer.id;

            return (
              <View
                key={offer.id}
                style={[
                  styles.offerCard,
                  Shadows.soft,
                ]}>
                {/* Colored Header Strip */}
                <View style={[styles.cardTopStrip, { backgroundColor: offer.color }]}>
                  <View style={styles.stripLeft}>
                    <Tag size={14} color={Palette.white} />
                    <Text style={styles.discountBadgeText}>{offer.discountAmount}</Text>
                  </View>
                  <Text style={styles.expiresText}>{offer.expiresText}</Text>
                </View>

                {/* Body Content */}
                <View style={styles.cardBody}>
                  <Text style={styles.offerTitle}>{offer.title}</Text>
                  <Text style={styles.offerSubtitle}>{offer.subtitle}</Text>
                  <Text style={styles.termsText}>• {offer.terms}</Text>

                  {/* Code & Action Footer */}
                  <View style={styles.cardFooter}>
                    <View style={styles.codeContainer}>
                      <Text style={styles.codeText}>{offer.code}</Text>
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => handleApplyOffer(offer)}
                      style={[
                        styles.applyBtn,
                        isApplied ? styles.applyBtnActive : styles.applyBtnDefault,
                      ]}>
                      {isApplied ? (
                        <>
                          <Check size={13} color={Palette.white} strokeWidth={3} />
                          <Text style={styles.applyBtnTextActive}>Applied</Text>
                        </>
                      ) : (
                        <>
                          <Copy size={13} color={Palette.terracotta} />
                          <Text style={styles.applyBtnTextDefault}>Apply Coupon</Text>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Customer Bottom Bar */}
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
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 16,
  },
  topBanner: {
    backgroundColor: Palette.mustardLight,
    borderRadius: Radius.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  topBannerTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    fontWeight: '800',
    color: Palette.mustardDark,
  },
  topBannerSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  offersList: {
    gap: 14,
  },
  offerCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  cardTopStrip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stripLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  discountBadgeText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 12.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  expiresText: {
    fontFamily: Typography.fontFamily,
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 10.5,
    fontWeight: '700',
  },
  cardBody: {
    padding: 14,
  },
  offerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  offerSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    marginTop: 2,
    lineHeight: 17,
  },
  termsText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
    marginTop: 6,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  codeContainer: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#DFD7C8',
    borderStyle: 'dashed',
  },
  codeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.charcoal,
    letterSpacing: 1,
  },
  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 5,
  },
  applyBtnDefault: {
    backgroundColor: Palette.terracottaLight,
    borderWidth: 1,
    borderColor: 'rgba(200, 75, 49, 0.25)',
  },
  applyBtnActive: {
    backgroundColor: Palette.sage,
  },
  applyBtnTextDefault: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  applyBtnTextActive: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.white,
  },
});
