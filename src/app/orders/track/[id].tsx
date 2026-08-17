import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  Store as StoreIcon,
  ShieldCheck,
  Zap,
  Play,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { CustomerBottomBar } from '@/components/navigation/CustomerBottomBar';
import { useApp } from '@/context/AppContext';
import { TimelineTracker } from '@/components/orders/TimelineTracker';
import { INITIAL_ORDERS } from '@/data/orders';

export default function OrderTrackScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { orders, advanceOrderStatus, cartItemCount } = useApp();

  const order = orders.find((o) => o.id === id) || INITIAL_ORDERS[0];

  const handleSimulateNextStep = () => {
    advanceOrderStatus(order.id);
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
          <Text style={styles.headerTitle}>Live Order Tracking</Text>
          <Text style={styles.headerSubtitle}>Order #{order.orderNumber}</Text>
        </View>

        {/* Demo Stage Advance Tool Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleSimulateNextStep}
          style={styles.demoStepBtn}>
          <Play size={12} color={Palette.white} fill={Palette.white} />
          <Text style={styles.demoStepText}>Next Step</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 80 : 16 },
        ]}>
        {/* Estimated Time Card */}
        <View style={[styles.etaCard, Shadows.card]}>
          <View style={styles.etaHeaderRow}>
            <View style={styles.etaTimeCol}>
              <Text style={styles.etaLabel}>ESTIMATED ARRIVAL</Text>
              <Text style={styles.etaTimeText}>
                {order.status === 'delivered' ? 'Delivered 🎉' : '25 Minutes'}
              </Text>
              <Text style={styles.etaSubText}>
                {order.status === 'delivered'
                  ? 'Delivered to your doorstep'
                  : 'Delivering to Greenwood Elements, New Town'}
              </Text>
            </View>

            <View style={styles.etaIconBox}>
              <Clock size={28} color={Palette.terracotta} />
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressBar,
                {
                  width:
                    order.status === 'placed'
                      ? '15%'
                      : order.status === 'accepted'
                      ? '35%'
                      : order.status === 'packing'
                      ? '60%'
                      : order.status === 'ready'
                      ? '75%'
                      : order.status === 'out_for_delivery'
                      ? '90%'
                      : '100%',
                },
              ]}
            />
          </View>
        </View>

        {/* Live Timeline Tracker */}
        <View style={[styles.timelineCard, Shadows.soft]}>
          <Text style={styles.timelineHeading}>Order Status</Text>
          <TimelineTracker timeline={order.timeline} />
        </View>

        {/* Store & Courier Contact Card */}
        <View style={[styles.contactCard, Shadows.soft]}>
          <Text style={styles.contactCardTitle}>Local Store Contact</Text>
          <View style={styles.contactRow}>
            <Image source={{ uri: order.storeAvatar }} style={styles.storeAvatar} />
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{order.storeName}</Text>
              <Text style={styles.contactMeta}>
                📍 {order.neighbourhood} • Verified Local Shop
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('Calling Store', `Connecting to ${order.storePhone}...`)}
              style={styles.callBtn}>
              <Phone size={15} color={Palette.terracotta} />
            </TouchableOpacity>
          </View>

          {order.deliveryPartnerName && (
            <>
              <View style={styles.divider} />
              <Text style={styles.contactCardTitle}>Paara Delivery Rider</Text>
              <View style={styles.contactRow}>
                <View style={styles.riderAvatarBox}>
                  <Zap size={18} color={Palette.white} />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{order.deliveryPartnerName}</Text>
                  <Text style={styles.contactMeta}>Electric cycle • 0.8 km away</Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() =>
                    Alert.alert('Calling Rider', `Connecting to ${order.deliveryPartnerPhone}...`)
                  }
                  style={styles.callBtn}>
                  <Phone size={15} color={Palette.terracotta} />
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>

        {/* Order Items Recap */}
        <View style={[styles.recapCard, Shadows.soft]}>
          <Text style={styles.recapTitle}>Order Details ({order.items.length} items)</Text>
          {order.items.map((item, index) => (
            <View key={index} style={styles.recapItemRow}>
              <Text style={styles.itemQty}>{item.quantity}x</Text>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.product.name} ({item.product.weight})
              </Text>
              <Text style={styles.itemTotal}>₹{item.product.price * item.quantity}</Text>
            </View>
          ))}

          <View style={styles.totalBreakdownRow}>
            <Text style={styles.totalPaidLabel}>Paid via {order.paymentMethod.toUpperCase()}</Text>
            <Text style={styles.totalPaidAmount}>₹{order.total}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Customer Bottom Navigation Bar */}
      <CustomerBottomBar activeTab="orders" />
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
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  demoStepBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.terracotta,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 4,
  },
  demoStepText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.white,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 16,
  },
  etaCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 18,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  etaHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  etaTimeCol: {
    flex: 1,
  },
  etaLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.terracotta,
    letterSpacing: 0.8,
  },
  etaTimeText: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 24,
    fontWeight: '900',
    color: Palette.charcoal,
    marginTop: 2,
  },
  etaSubText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    marginTop: 2,
  },
  etaIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    height: 6,
    backgroundColor: Palette.sandBg,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Palette.terracotta,
    borderRadius: 3,
  },
  timelineCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 18,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  timelineHeading: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 12,
  },
  contactCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  contactCardTitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoalMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  storeAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  riderAvatarBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Palette.mustard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontFamily: Typography.fontFamily,
    fontSize: 13.5,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  contactMeta: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  callBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Palette.terracottaLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Palette.surfaceBorder,
    marginVertical: 14,
  },
  recapCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 16,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  recapTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
    marginBottom: 10,
  },
  recapItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  itemQty: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.terracotta,
    width: 24,
  },
  itemName: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoal,
    flex: 1,
  },
  itemTotal: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  totalBreakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  totalPaidLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
  },
  totalPaidAmount: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '900',
    color: Palette.charcoal,
  },
});
