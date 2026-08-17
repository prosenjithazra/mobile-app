import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Package,
  Clock,
  CheckCircle,
  ArrowRight,
  RotateCcw,
  Store as StoreIcon,
  ChevronRight,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { Order } from '@/types';

export default function OrdersHistoryScreen() {
  const router = useRouter();
  const { orders, reorder, cartItemCount } = useApp();
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');

  const activeOrders = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'cancelled'
  );
  const pastOrders = orders.filter((o) => o.status === 'delivered');

  const displayedOrders = activeTab === 'active' ? activeOrders : pastOrders;

  const handleTrackOrder = (order: Order) => {
    router.push(`/orders/track/${order.id}`);
  };

  const handleReorder = (order: Order) => {
    reorder(order.id);
    router.push('/cart');
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'placed':
        return { label: 'Order Placed', color: Palette.terracotta, bg: Palette.terracottaLight };
      case 'accepted':
        return { label: 'Store Accepted', color: Palette.mustardDark, bg: Palette.mustardLight };
      case 'packing':
        return { label: 'Preparing Items', color: Palette.mustardDark, bg: Palette.mustardLight };
      case 'ready':
        return { label: 'Ready for Pickup', color: Palette.sageDark, bg: Palette.sageLight };
      case 'out_for_delivery':
        return { label: 'Out for Delivery 🛵', color: Palette.terracotta, bg: Palette.terracottaLight };
      case 'delivered':
        return { label: 'Delivered', color: Palette.sage, bg: Palette.sageLight };
      default:
        return { label: status, color: Palette.charcoalMuted, bg: Palette.sandBg };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Orders</Text>
          <Text style={styles.headerSubtitle}>আপনার সব অর্ডার ও ট্র্যাকিং</Text>
        </View>
        <View style={styles.totalOrdersPill}>
          <Text style={styles.totalOrdersText}>{orders.length} Total Orders</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setActiveTab('active')}
          style={[styles.tabBtn, activeTab === 'active' && styles.tabBtnActive]}>
          <Text style={[styles.tabText, activeTab === 'active' && styles.tabTextActive]}>
            Active Orders ({activeOrders.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setActiveTab('past')}
          style={[styles.tabBtn, activeTab === 'past' && styles.tabBtnActive]}>
          <Text style={[styles.tabText, activeTab === 'past' && styles.tabTextActive]}>
            Past Orders ({pastOrders.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Orders List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 80 : 16 },
        ]}>
        {displayedOrders.map((order) => {
          const badge = getStatusBadge(order.status);
          const isOngoing = order.status !== 'delivered' && order.status !== 'cancelled';

          return (
            <View key={order.id} style={[styles.orderCard, Shadows.soft]}>
              {/* Card Header */}
              <View style={styles.cardHeader}>
                <View style={styles.storeInfoRow}>
                  <Image source={{ uri: order.storeAvatar }} style={styles.storeAvatar} />
                  <View>
                    <Text style={styles.storeName}>{order.storeName}</Text>
                    <Text style={styles.orderDate}>{order.createdAt}</Text>
                  </View>
                </View>

                <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                  <Text style={[styles.statusBadgeText, { color: badge.color }]}>
                    {badge.label}
                  </Text>
                </View>
              </View>

              {/* Items List Preview */}
              <View style={styles.itemsPreview}>
                <Text style={styles.itemsCountText}>{order.items.length} items ordered:</Text>
                {order.items.slice(0, 3).map((item, idx) => (
                  <Text key={idx} style={styles.itemLine} numberOfLines={1}>
                    • {item.quantity}x {item.product.name} ({item.product.weight})
                  </Text>
                ))}
                {order.items.length > 3 && (
                  <Text style={styles.moreItemsText}>
                    +{order.items.length - 3} more items
                  </Text>
                )}
              </View>

              {/* Card Footer with Price & Actions */}
              <View style={styles.cardFooter}>
                <View style={styles.totalBlock}>
                  <Text style={styles.totalLabel}>Total Paid</Text>
                  <Text style={styles.totalAmount}>₹{order.total}</Text>
                </View>

                <View style={styles.actionButtonsRow}>
                  {isOngoing ? (
                    <TouchableOpacity
                      activeOpacity={0.85}
                      onPress={() => handleTrackOrder(order)}
                      style={styles.trackBtn}>
                      <Clock size={13} color={Palette.white} />
                      <Text style={styles.trackBtnText}>Track Live</Text>
                    </TouchableOpacity>
                  ) : (
                    <>
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => handleTrackOrder(order)}
                        style={styles.detailsBtn}>
                        <Text style={styles.detailsBtnText}>Receipt</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => handleReorder(order)}
                        style={styles.reorderBtn}>
                        <RotateCcw size={12} color={Palette.white} />
                        <Text style={styles.reorderBtnText}>Reorder</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </View>
            </View>
          );
        })}

        {displayedOrders.length === 0 && (
          <View style={styles.emptyContainer}>
            <Package size={44} color={Palette.charcoalSubtle} />
            <Text style={styles.emptyTitle}>
              {activeTab === 'active' ? 'No active orders' : 'No past orders yet'}
            </Text>
            <Text style={styles.emptySub}>
              {activeTab === 'active'
                ? 'Your ongoing deliveries from Kolkata shops will show up here.'
                : 'Items you order will be saved here for instant reordering.'}
            </Text>
          </View>
        )}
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
  headerTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 20,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  headerSubtitle: {
    fontFamily: Typography.bengaliFontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  totalOrdersPill: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  totalOrdersText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    color: Palette.charcoalMuted,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  tabBtn: {
    flex: 1,
    backgroundColor: Palette.cardBg,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  tabBtnActive: {
    backgroundColor: Palette.charcoal,
    borderColor: Palette.charcoal,
  },
  tabText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  tabTextActive: {
    color: Palette.white,
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 20,
  },
  orderCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  storeInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  storeAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.sandBg,
  },
  storeName: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  orderDate: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
  },
  itemsPreview: {
    paddingVertical: 10,
  },
  itemsCountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.charcoalMuted,
    marginBottom: 4,
  },
  itemLine: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoal,
    lineHeight: 18,
  },
  moreItemsText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.terracotta,
    fontWeight: '700',
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  totalBlock: {},
  totalLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalMuted,
  },
  totalAmount: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trackBtn: {
    backgroundColor: Palette.terracotta,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 5,
  },
  trackBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  detailsBtn: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  detailsBtnText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  reorderBtn: {
    backgroundColor: Palette.charcoal,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 4,
  },
  reorderBtnText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 12,
    fontWeight: '800',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 17,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  emptySub: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoalMuted,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
  },
});
