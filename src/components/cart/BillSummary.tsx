import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShieldCheck, Sparkles } from 'lucide-react-native';
import { Palette, Typography, Radius } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export const BillSummary: React.FC = () => {
  const { cartTotal, cartStore, couponDiscount, freeDeliveryRemaining, appliedCoupon } = useApp();

  const deliveryFee = freeDeliveryRemaining === 0 ? 0 : cartStore?.deliveryFee || 20;
  const grandTotal = Math.max(0, cartTotal + deliveryFee - couponDiscount);
  const totalSavings = couponDiscount + (freeDeliveryRemaining === 0 ? 20 : 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bill Details</Text>

      {/* Free Delivery Meter Banner */}
      <View
        style={[
          styles.meterBanner,
          freeDeliveryRemaining === 0 ? styles.meterBannerUnlocked : styles.meterBannerProgress,
        ]}>
        <Sparkles
          size={14}
          color={freeDeliveryRemaining === 0 ? Palette.sageDark : Palette.mustardDark}
        />
        <Text
          style={[
            styles.meterText,
            freeDeliveryRemaining === 0 ? styles.meterTextUnlocked : styles.meterTextProgress,
          ]}>
          {freeDeliveryRemaining === 0
            ? '🎉 Free delivery unlocked for this order!'
            : `₹${freeDeliveryRemaining} more to unlock free delivery`}
        </Text>
      </View>

      {/* Breakdown Rows */}
      <View style={styles.rowsList}>
        <View style={styles.row}>
          <Text style={styles.label}>Item Total</Text>
          <Text style={styles.value}>₹{cartTotal}</Text>
        </View>

        <View style={styles.row}>
          <View style={styles.labelWithBadge}>
            <Text style={styles.label}>Local Delivery Partner Fee</Text>
          </View>
          {deliveryFee === 0 ? (
            <View style={styles.freeBadge}>
              <Text style={styles.freeBadgeText}>FREE</Text>
            </View>
          ) : (
            <Text style={styles.value}>₹{deliveryFee}</Text>
          )}
        </View>

        {appliedCoupon && couponDiscount > 0 && (
          <View style={styles.row}>
            <Text style={[styles.label, { color: Palette.terracotta, fontWeight: '700' }]}>
              Coupon ({appliedCoupon.code})
            </Text>
            <Text style={[styles.value, { color: Palette.terracotta, fontWeight: '800' }]}>
              - ₹{couponDiscount}
            </Text>
          </View>
        )}

        <View style={styles.row}>
          <Text style={styles.label}>Eco Cloth Packaging</Text>
          <Text style={[styles.value, { color: Palette.sage, fontWeight: '700' }]}>FREE</Text>
        </View>
      </View>

      {/* Grand Total */}
      <View style={styles.totalRow}>
        <View>
          <Text style={styles.totalLabel}>To Pay</Text>
          <Text style={styles.totalSub}>Inclusive of all local taxes</Text>
        </View>
        <Text style={styles.grandTotalText}>₹{grandTotal}</Text>
      </View>

      {totalSavings > 0 && (
        <View style={styles.savingsBanner}>
          <ShieldCheck size={14} color={Palette.sage} />
          <Text style={styles.savingsText}>
            You saved ₹{totalSavings} on this local order!
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginVertical: 10,
  },
  title: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 10,
  },
  meterBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 8,
    marginBottom: 12,
  },
  meterBannerProgress: {
    backgroundColor: Palette.mustardLight,
  },
  meterBannerUnlocked: {
    backgroundColor: Palette.sageLight,
  },
  meterText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
  },
  meterTextProgress: {
    color: Palette.mustardDark,
  },
  meterTextUnlocked: {
    color: Palette.sageDark,
  },
  rowsList: {
    gap: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
  },
  value: {
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  freeBadge: {
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  freeBadgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.sage,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
  },
  totalLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  totalSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
  },
  grandTotalText: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  savingsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.sageLight,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 12,
    gap: 6,
  },
  savingsText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.sageDark,
  },
});
