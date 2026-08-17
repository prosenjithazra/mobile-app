import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Check,
  Clock,
  MapPin,
  ArrowRight,
  Home,
  Store,
  Sparkles,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';

export default function OrderSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    orderId: string;
    orderNumber: string;
    storeName: string;
    total: string;
  }>();

  const orderNumber = params.orderNumber || 'KL1024';
  const storeName = params.storeName || 'Maa Durga Stores';
  const orderId = params.orderId || 'order-kl1024';

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleTrackOrder = () => {
    router.replace(`/orders/track/${orderId}`);
  };

  const handleBackToHome = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Decorative Rings */}
      <View style={styles.bgRing1} />
      <View style={styles.bgRing2} />

      <View style={styles.content}>
        {/* Animated Checkmark Circle */}
        <Animated.View
          style={[
            styles.checkCircle,
            Shadows.card,
            { transform: [{ scale: scaleAnim }] },
          ]}>
          <Check size={48} color={Palette.white} strokeWidth={3.5} />
        </Animated.View>

        <Animated.View
          style={[
            styles.animatedDetails,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}>
          <View style={styles.confirmedBadge}>
            <Sparkles size={13} color={Palette.sageDark} />
            <Text style={styles.confirmedBadgeText}>ORDER CONFIRMED</Text>
          </View>

          <Text style={styles.title}>Order Confirmed!</Text>
          <Text style={styles.bengaliTitle}>আপনার অর্ডার গ্রহণ করা হয়েছে</Text>

          <Text style={styles.message}>
            Your order has been sent to <Text style={styles.storeHighlight}>{storeName}</Text>. The shopkeeper is currently preparing your fresh items.
          </Text>

          {/* Order Details Ticket */}
          <View style={[styles.ticketCard, Shadows.soft]}>
            <View style={styles.ticketRow}>
              <Text style={styles.ticketLabel}>Order Reference</Text>
              <Text style={styles.ticketNumber}>#{orderNumber}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.ticketRow}>
              <View style={styles.metaWithIcon}>
                <Clock size={15} color={Palette.terracotta} />
                <Text style={styles.ticketLabel}>Estimated Delivery</Text>
              </View>
              <Text style={styles.etaText}>25–35 min</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.ticketRow}>
              <View style={styles.metaWithIcon}>
                <Store size={15} color={Palette.charcoalMuted} />
                <Text style={styles.ticketLabel}>Local Store</Text>
              </View>
              <Text style={styles.ticketValue}>{storeName}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleTrackOrder}
              style={[styles.trackBtn, Shadows.soft]}>
              <Text style={styles.trackBtnText}>Track Live Order</Text>
              <ArrowRight size={16} color={Palette.white} strokeWidth={2.5} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleBackToHome}
              style={styles.homeBtn}>
              <Home size={16} color={Palette.charcoal} />
              <Text style={styles.homeBtnText}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.ivoryBg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  bgRing1: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    borderWidth: 1,
    borderColor: 'rgba(45, 106, 79, 0.1)',
    top: '15%',
  },
  bgRing2: {
    position: 'absolute',
    width: 480,
    height: 480,
    borderRadius: 240,
    borderWidth: 1,
    borderColor: 'rgba(200, 75, 49, 0.06)',
    top: '8%',
  },
  content: {
    width: '90%',
    maxWidth: 380,
    alignItems: 'center',
    zIndex: 10,
  },
  checkCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Palette.sage,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#D4EAD9',
  },
  animatedDetails: {
    width: '100%',
    alignItems: 'center',
  },
  confirmedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.sageLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 5,
    marginBottom: 10,
  },
  confirmedBadgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.sageDark,
    letterSpacing: 0.8,
  },
  title: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 26,
    fontWeight: '900',
    color: Palette.charcoal,
    letterSpacing: -0.3,
  },
  bengaliTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  message: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 8,
    marginBottom: 20,
  },
  storeHighlight: {
    color: Palette.charcoal,
    fontWeight: '700',
  },
  ticketCard: {
    width: '100%',
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 24,
  },
  ticketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  ticketLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
  },
  ticketNumber: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '900',
    color: Palette.terracotta,
  },
  metaWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  etaText: {
    fontFamily: Typography.fontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.terracotta,
  },
  ticketValue: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  divider: {
    height: 1,
    backgroundColor: Palette.surfaceBorder,
  },
  actions: {
    width: '100%',
    gap: 10,
  },
  trackBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radius.button,
    gap: 8,
  },
  trackBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 15,
    fontWeight: '800',
  },
  homeBtn: {
    backgroundColor: Palette.sandBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: Radius.button,
    gap: 8,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  homeBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.charcoal,
    fontSize: 14,
    fontWeight: '700',
  },
});
