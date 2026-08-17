import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Store as StoreIcon,
  Trash2,
  Tag,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { BillSummary } from '@/components/cart/BillSummary';

export default function CartScreen() {
  const router = useRouter();
  const {
    cart,
    cartTotal,
    cartItemCount,
    cartStore,
    freeDeliveryRemaining,
    couponDiscount,
    appliedCoupon,
    applyCoupon,
    addToCart,
    updateQuantity,
    clearCart,
  } = useApp();

  const [couponCode, setCouponCode] = useState('');
  const [deliveryTip, setDeliveryTip] = useState(20);

  const displayStore = cartStore || {
    name: 'Maa Durga Stores',
    avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
    neighbourhood: 'Action Area 1, New Town',
    deliveryTimeMin: '25–35 min',
    freeDeliveryAbove: 399,
    deliveryFee: 25,
  };

  const deliveryFee = freeDeliveryRemaining === 0 ? 0 : displayStore.deliveryFee;
  const grandTotal = Math.max(0, cartTotal + deliveryFee - couponDiscount + deliveryTip);

  const handleApplyCustomCoupon = () => {
    if (!couponCode.trim()) return;
    if (couponCode.toUpperCase() === 'FIRSTPAARA') {
      applyCoupon({
        id: 'c-first',
        code: 'FIRSTPAARA',
        title: 'Flat ₹50 OFF',
        subtitle: 'Valid on your first local order above ₹299',
        discountAmount: '₹50 OFF',
        minOrder: 299,
        discountType: 'flat',
        expiresText: 'Valid today',
        terms: 'Applicable once per user',
        color: Palette.terracotta,
        bgGradient: ['#C84B31', '#A83B23'],
      });
      Alert.alert('Coupon Applied 🎉', 'FIRSTPAARA gives you ₹50 OFF!');
      setCouponCode('');
    } else {
      Alert.alert('Invalid Coupon', 'Please check code or select from available offers.');
    }
  };

  const handleProceedToCheckout = () => {
    router.push('/checkout');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          style={styles.backBtn}>
          <ArrowLeft size={18} color={Palette.charcoal} />
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.headerTitle}>Your Basket</Text>
          <Text style={styles.headerSubtitle}>
            {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}
          </Text>
        </View>

        {cart.length > 0 ? (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={clearCart}
            style={styles.clearBtn}>
            <Trash2 size={16} color={Palette.danger} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 36 }} />
        )}
      </View>

      {cart.length > 0 ? (
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {/* Store Header Banner */}
            <View style={[styles.storeBanner, Shadows.soft]}>
              <Image source={{ uri: displayStore.avatarUrl }} style={styles.storeAvatar} />
              <View style={styles.storeInfo}>
                <Text style={styles.deliveringFromLabel}>Delivering From</Text>
                <Text style={styles.storeName}>{displayStore.name}</Text>
                <Text style={styles.storeAddress} numberOfLines={1}>
                  📍 {displayStore.neighbourhood} • {displayStore.deliveryTimeMin} delivery
                </Text>
              </View>
            </View>

            {/* Cart Items List */}
            <View style={[styles.itemsCard, Shadows.soft]}>
              <Text style={styles.cardHeading}>Items in Cart</Text>
              {cart.map((item, index) => (
                <View
                  key={item.product.id}
                  style={[
                    styles.itemRow,
                    index < cart.length - 1 && styles.itemDivider,
                  ]}>
                  <Image
                    source={{ uri: item.product.imageUrl }}
                    style={styles.itemImg}
                  />

                  <View style={styles.itemInfoCol}>
                    <Text style={styles.itemName} numberOfLines={1}>
                      {item.product.name}
                    </Text>
                    <Text style={styles.itemBengali}>
                      {item.product.bengaliName} • {item.product.weight}
                    </Text>
                    <Text style={styles.itemPrice}>
                      ₹{item.product.price * item.quantity}
                      <Text style={styles.itemUnitPrice}>
                        {' '}(₹{item.product.price} each)
                      </Text>
                    </Text>
                  </View>

                  <QuantitySelector
                    quantity={item.quantity}
                    onIncrement={() => addToCart(item.product, 1)}
                    onDecrement={() => updateQuantity(item.product.id, item.quantity - 1)}
                    size="sm"
                  />
                </View>
              ))}
            </View>

            {/* Coupon / Promo Box */}
            <View style={[styles.couponCard, Shadows.soft]}>
              <View style={styles.couponTopRow}>
                <Tag size={15} color={Palette.mustardDark} />
                <Text style={styles.couponTitle}>Apply Store Coupon</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.push('/offers')}>
                  <Text style={styles.viewCouponsText}>View All (10)</Text>
                </TouchableOpacity>
              </View>

              {appliedCoupon ? (
                <View style={styles.appliedCouponRow}>
                  <View style={styles.appliedCodePill}>
                    <Text style={styles.appliedCodeText}>✓ {appliedCoupon.code}</Text>
                    <Text style={styles.appliedDiscountText}>
                      ({appliedCoupon.discountAmount})
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => applyCoupon(null)}
                    style={styles.removeCouponBtn}>
                    <Text style={styles.removeCouponText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.couponInputRow}>
                  <TextInput
                    placeholder="Enter code (e.g. FIRSTPAARA)"
                    placeholderTextColor={Palette.charcoalSubtle}
                    value={couponCode}
                    onChangeText={setCouponCode}
                    autoCapitalize="characters"
                    style={styles.couponInput}
                  />
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleApplyCustomCoupon}
                    style={styles.applyCouponBtn}>
                    <Text style={styles.applyCouponText}>Apply</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Delivery Partner Tip */}
            <View style={[styles.tipCard, Shadows.soft]}>
              <Text style={styles.tipTitle}>Tip your Paara delivery partner</Text>
              <Text style={styles.tipSub}>100% of the tip goes directly to your rider</Text>

              <View style={styles.tipPillsRow}>
                {[10, 20, 30, 50].map((amount) => (
                  <TouchableOpacity
                    key={amount}
                    activeOpacity={0.8}
                    onPress={() => setDeliveryTip(deliveryTip === amount ? 0 : amount)}
                    style={[
                      styles.tipPill,
                      deliveryTip === amount && styles.tipPillActive,
                    ]}>
                    <Text
                      style={[
                        styles.tipPillText,
                        deliveryTip === amount && styles.tipPillTextActive,
                      ]}>
                      ₹{amount}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Bill Summary */}
            <BillSummary />

            {/* Environmental Packing Note */}
            <View style={styles.ecoNote}>
              <ShieldCheck size={14} color={Palette.sage} />
              <Text style={styles.ecoText}>
                Freshly packed in biodegradable fabric pouches by local vendors.
              </Text>
            </View>
          </ScrollView>

          {/* Sticky Bottom Checkout CTA */}
          <View style={[styles.bottomBar, Shadows.floating]}>
            <View style={styles.bottomTotalCol}>
              <Text style={styles.bottomTotalLabel}>TO PAY</Text>
              <Text style={styles.bottomTotalAmount}>₹{grandTotal}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleProceedToCheckout}
              style={styles.checkoutBtn}>
              <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
              <ArrowRight size={15} color={Palette.white} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // Empty Cart State
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconBox}>
            <ShoppingBag size={44} color={Palette.terracotta} strokeWidth={1.5} />
          </View>
          <Text style={styles.emptyTitle}>Your Basket is Empty</Text>
          <Text style={styles.emptySub}>
            Explore fresh groceries and household essentials from your trusted Kolkata neighbourhood shops.
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push('/(tabs)')}
            style={styles.startShoppingBtn}>
            <Text style={styles.startShoppingText}>Explore Local Market</Text>
            <ArrowRight size={15} color={Palette.white} />
          </TouchableOpacity>
        </View>
      )}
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
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  clearBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: Palette.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 110,
    gap: 12,
  },
  storeBanner: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  storeAvatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
  },
  storeInfo: {
    flex: 1,
  },
  deliveringFromLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '800',
    color: Palette.terracotta,
    textTransform: 'uppercase',
  },
  storeName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  storeAddress: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  itemsCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  cardHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
  },
  itemDivider: {
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  itemImg: {
    width: 46,
    height: 46,
    borderRadius: Radius.sm,
    backgroundColor: Palette.sandBg,
  },
  itemInfoCol: {
    flex: 1,
  },
  itemName: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  itemBengali: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  itemPrice: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '800',
    color: Palette.charcoal,
    marginTop: 2,
  },
  itemUnitPrice: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
    fontWeight: '400',
  },
  couponCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  couponTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  couponTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.charcoal,
    flex: 1,
    marginLeft: 6,
  },
  viewCouponsText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  couponInputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  couponInput: {
    flex: 1,
    backgroundColor: Palette.sandBg,
    borderRadius: Radius.button,
    paddingHorizontal: 12,
    paddingVertical: 7,
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoal,
  },
  applyCouponBtn: {
    backgroundColor: Palette.charcoal,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: Radius.button,
  },
  applyCouponText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 12,
    fontWeight: '800',
  },
  appliedCouponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.sageLight,
    padding: 8,
    borderRadius: Radius.sm,
  },
  appliedCodePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  appliedCodeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '800',
    color: Palette.sageDark,
  },
  appliedDiscountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.sageDark,
  },
  removeCouponBtn: {
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  removeCouponText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.danger,
  },
  tipCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  tipTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  tipSub: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
    marginBottom: 8,
  },
  tipPillsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tipPill: {
    flex: 1,
    backgroundColor: Palette.sandBg,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: Radius.button,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  tipPillActive: {
    backgroundColor: Palette.terracotta,
    borderColor: Palette.terracotta,
  },
  tipPillText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  tipPillTextActive: {
    color: Palette.white,
  },
  ecoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Palette.sageLight,
    padding: 8,
    borderRadius: Radius.sm,
  },
  ecoText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.sageDark,
    flex: 1,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Palette.white,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 22,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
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
  checkoutBtn: {
    flex: 1,
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.button,
    gap: 6,
  },
  checkoutBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 14,
    fontWeight: '800',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    gap: 10,
  },
  emptyIconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  emptySub: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 17,
  },
  startShoppingBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: Radius.button,
    gap: 6,
    marginTop: 8,
  },
  startShoppingText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
});
