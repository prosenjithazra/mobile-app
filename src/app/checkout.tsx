import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  MapPin,
  Clock,
  CreditCard,
  Banknote,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function CheckoutScreen() {
  const router = useRouter();
  const {
    cart,
    cartTotal,
    cartItemCount,
    cartStore,
    freeDeliveryRemaining,
    couponDiscount,
    currentLocation,
    createOrder,
  } = useApp();

  const [deliverySpeed, setDeliverySpeed] = useState<'asap' | 'evening'>('asap');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod' | 'card'>('upi');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');

  const displayStore = cartStore || {
    name: 'Maa Durga Stores',
    avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
    neighbourhood: 'Action Area 1, New Town',
    deliveryFee: 25,
  };

  const deliveryFee = freeDeliveryRemaining === 0 ? 0 : displayStore.deliveryFee;
  const packagingFee = 0;
  const grandTotal = Math.max(0, cartTotal + deliveryFee - couponDiscount);

  const handlePlaceOrder = () => {
    createOrder({
      address: `Flat 4B, Greenwood Elements, ${currentLocation.name}`,
      paymentMethod,
      instructions: deliveryInstructions,
    });
    router.replace('/order-success');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.backBtn}>
          <ArrowLeft size={20} color={Palette.charcoal} />
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.headerTitle}>One-Page Checkout</Text>
          <Text style={styles.headerSubtitle}>সুরক্ষিত চেকআউট</Text>
        </View>

        <View style={styles.secureBadge}>
          <Lock size={12} color={Palette.sage} />
          <Text style={styles.secureText}>100% Safe</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Delivery Address Card */}
        <View style={[styles.card, Shadows.soft]}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardIconBox}>
              <MapPin size={16} color={Palette.terracotta} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Delivery Address</Text>
              <Text style={styles.addressName}>Home • Greenwood Elements, Flat 4B</Text>
              <Text style={styles.addressDetail}>
                Action Area 1, {currentLocation.name}
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push('/location')}
              style={styles.changeBtn}>
              <Text style={styles.changeBtnText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Speed / Slot */}
        <View style={[styles.card, Shadows.soft]}>
          <Text style={styles.sectionHeading}>Delivery Time</Text>
          <View style={styles.slotOptionRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setDeliverySpeed('asap')}
              style={[
                styles.slotBox,
                deliverySpeed === 'asap' && styles.slotBoxActive,
              ]}>
              <Clock size={16} color={deliverySpeed === 'asap' ? Palette.terracotta : Palette.charcoalMuted} />
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.slotTitle,
                    deliverySpeed === 'asap' && styles.slotTitleActive,
                  ]}>
                  Instant Paara Speed (25–35 mins)
                </Text>
                <Text style={styles.slotSub}>
                  Direct dispatch from {displayStore.name}
                </Text>
              </View>
              {deliverySpeed === 'asap' && (
                <CheckCircle2 size={16} color={Palette.terracotta} fill={Palette.terracottaLight} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setDeliverySpeed('evening')}
              style={[
                styles.slotBox,
                deliverySpeed === 'evening' && styles.slotBoxActive,
              ]}>
              <Clock size={16} color={deliverySpeed === 'evening' ? Palette.terracotta : Palette.charcoalMuted} />
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.slotTitle,
                    deliverySpeed === 'evening' && styles.slotTitleActive,
                  ]}>
                  Evening Slot (6:00 PM – 8:00 PM)
                </Text>
                <Text style={styles.slotSub}>Relaxed evening delivery</Text>
              </View>
              {deliverySpeed === 'evening' && (
                <CheckCircle2 size={16} color={Palette.terracotta} fill={Palette.terracottaLight} />
              )}
            </TouchableOpacity>
          </View>

          {/* Delivery Note */}
          <View style={styles.noteInputBox}>
            <TextInput
              placeholder="Add rider note (e.g. Leave at door, call on arrival)"
              placeholderTextColor={Palette.charcoalSubtle}
              value={deliveryInstructions}
              onChangeText={setDeliveryInstructions}
              style={styles.noteInput}
            />
          </View>
        </View>

        {/* Payment Method Selector */}
        <View style={[styles.card, Shadows.soft]}>
          <Text style={styles.sectionHeading}>Choose Payment Method</Text>

          <View style={styles.paymentMethodsList}>
            {/* UPI */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setPaymentMethod('upi')}
              style={[
                styles.paymentOption,
                paymentMethod === 'upi' && styles.paymentOptionActive,
              ]}>
              <View style={styles.paymentIconBox}>
                <Smartphone size={18} color={Palette.terracotta} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.paymentName}>UPI / GPay / PhonePe / Paytm</Text>
                <Text style={styles.paymentSub}>Instant and zero transaction fees</Text>
              </View>
              <View
                style={[
                  styles.radioDot,
                  paymentMethod === 'upi' && styles.radioDotActive,
                ]}
              />
            </TouchableOpacity>

            {/* Cash on Delivery */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setPaymentMethod('cod')}
              style={[
                styles.paymentOption,
                paymentMethod === 'cod' && styles.paymentOptionActive,
              ]}>
              <View style={styles.paymentIconBox}>
                <Banknote size={18} color={Palette.sage} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.paymentName}>Cash on Delivery (COD)</Text>
                <Text style={styles.paymentSub}>Pay cash or UPI at your doorstep</Text>
              </View>
              <View
                style={[
                  styles.radioDot,
                  paymentMethod === 'cod' && styles.radioDotActive,
                ]}
              />
            </TouchableOpacity>

            {/* Credit / Debit Card */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setPaymentMethod('card')}
              style={[
                styles.paymentOption,
                paymentMethod === 'card' && styles.paymentOptionActive,
              ]}>
              <View style={styles.paymentIconBox}>
                <CreditCard size={18} color={Palette.mustardDark} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.paymentName}>Credit / Debit Cards</Text>
                <Text style={styles.paymentSub}>Visa, Mastercard, RuPay</Text>
              </View>
              <View
                style={[
                  styles.radioDot,
                  paymentMethod === 'card' && styles.radioDotActive,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary Recap */}
        <View style={[styles.card, Shadows.soft]}>
          <Text style={styles.sectionHeading}>Order Summary</Text>
          <View style={styles.summaryStoreRow}>
            <Image source={{ uri: displayStore.avatarUrl }} style={styles.summaryStoreImg} />
            <View style={{ flex: 1 }}>
              <Text style={styles.summaryStoreName}>{displayStore.name}</Text>
              <Text style={styles.summaryItemsText}>{cartItemCount} items in order</Text>
            </View>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryBillRow}>
            <Text style={styles.summaryBillLabel}>Items Total</Text>
            <Text style={styles.summaryBillValue}>₹{cartTotal}</Text>
          </View>

          {couponDiscount > 0 && (
            <View style={styles.summaryBillRow}>
              <Text style={[styles.summaryBillLabel, { color: Palette.sage }]}>
                Coupon Savings
              </Text>
              <Text style={[styles.summaryBillValue, { color: Palette.sage }]}>
                -₹{couponDiscount}
              </Text>
            </View>
          )}

          <View style={styles.summaryBillRow}>
            <Text style={styles.summaryBillLabel}>Delivery Fee</Text>
            <Text style={styles.summaryBillValue}>
              {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
            </Text>
          </View>

          <View style={styles.summaryBillRow}>
            <Text style={styles.summaryBillLabel}>Eco Packaging</Text>
            <Text style={[styles.summaryBillValue, { color: Palette.sage, fontWeight: '700' }]}>
              FREE
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryGrandTotalRow}>
            <Text style={styles.summaryGrandLabel}>Grand Total</Text>
            <Text style={styles.summaryGrandValue}>₹{grandTotal}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Place Order CTA */}
      <View style={[styles.bottomBar, Shadows.floating]}>
        <View style={styles.bottomTotalCol}>
          <Text style={styles.bottomTotalLabel}>TOTAL AMOUNT</Text>
          <Text style={styles.bottomTotalAmount}>₹{grandTotal}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handlePlaceOrder}
          style={styles.placeOrderBtn}>
          <Text style={styles.placeOrderBtnText}>
            {paymentMethod === 'cod' ? 'Place COD Order' : 'Pay & Place Order'}
          </Text>
        </TouchableOpacity>
      </View>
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
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  secureText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.sageDark,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 110,
    gap: 14,
  },
  card: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  cardIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoalMuted,
    textTransform: 'uppercase',
  },
  addressName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14.5,
    fontWeight: '800',
    color: Palette.charcoal,
    marginTop: 2,
  },
  addressDetail: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  changeBtn: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  changeBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  sectionHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 12,
  },
  slotOptionRow: {
    gap: 10,
  },
  slotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    backgroundColor: Palette.sandBg,
    gap: 10,
  },
  slotBoxActive: {
    backgroundColor: Palette.terracottaLight,
    borderColor: Palette.terracotta,
  },
  slotTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  slotTitleActive: {
    color: Palette.terracottaDark,
    fontWeight: '800',
  },
  slotSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  noteInputBox: {
    marginTop: 12,
  },
  noteInput: {
    backgroundColor: Palette.sandBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoal,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as any) : {}),
  },
  paymentMethodsList: {
    gap: 10,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    backgroundColor: Palette.sandBg,
    gap: 10,
  },
  paymentOptionActive: {
    backgroundColor: Palette.white,
    borderColor: Palette.charcoal,
  },
  paymentIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentName: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  paymentSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  radioDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Palette.charcoalSubtle,
  },
  radioDotActive: {
    borderColor: Palette.terracotta,
    backgroundColor: Palette.terracotta,
  },
  summaryStoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  summaryStoreImg: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  summaryStoreName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  summaryItemsText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: Palette.surfaceBorder,
    marginVertical: 10,
  },
  summaryBillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  summaryBillLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
  },
  summaryBillValue: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  summaryGrandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  summaryGrandLabel: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  summaryGrandValue: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Palette.white,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  bottomTotalCol: {
    justifyContent: 'center',
  },
  bottomTotalLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '800',
    color: Palette.charcoalMuted,
    letterSpacing: 0.5,
  },
  bottomTotalAmount: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 22,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  placeOrderBtn: {
    flex: 1,
    backgroundColor: Palette.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radius.button,
  },
  placeOrderBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
});
