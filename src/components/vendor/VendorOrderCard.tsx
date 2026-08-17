import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Package, Clock, MapPin, CheckCircle, ArrowRight, User } from 'lucide-react-native';
import { Order, OrderStatus } from '@/types';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

interface VendorOrderCardProps {
  order: Order;
  onAdvanceStatus?: () => void;
}

export const VendorOrderCard: React.FC<VendorOrderCardProps> = ({ order }) => {
  const { advanceOrderStatus } = useApp();

  const getStatusBadge = () => {
    switch (order.status) {
      case 'placed':
        return {
          label: 'NEW ORDER',
          bg: Palette.terracottaLight,
          color: Palette.terracotta,
          dotColor: Palette.terracotta,
        };
      case 'accepted':
        return {
          label: 'ACCEPTED',
          bg: Palette.mustardLight,
          color: Palette.mustardDark,
          dotColor: Palette.mustard,
        };
      case 'packing':
        return {
          label: 'PACKING ITEMS',
          bg: '#EDE9FE',
          color: '#6D28D9',
          dotColor: '#7C3AED',
        };
      case 'ready':
        return {
          label: 'READY FOR PICKUP',
          bg: '#E0F2FE',
          color: '#0369A1',
          dotColor: '#0284C7',
        };
      case 'out_for_delivery':
        return {
          label: 'OUT FOR DELIVERY',
          bg: '#FEF3C7',
          color: '#B45309',
          dotColor: '#F59E0B',
        };
      case 'delivered':
        return {
          label: 'DELIVERED',
          bg: Palette.sageLight,
          color: Palette.sage,
          dotColor: Palette.sage,
        };
      default:
        return {
          label: 'ACTIVE',
          bg: Palette.sandBg,
          color: Palette.charcoal,
          dotColor: Palette.charcoalMuted,
        };
    }
  };

  const currentBadge = getStatusBadge();

  const getNextActionConfig = () => {
    switch (order.status) {
      case 'placed':
        return {
          actionText: 'Accept Order',
          nextStatus: 'accepted' as OrderStatus,
          btnBg: Palette.sage,
        };
      case 'accepted':
        return {
          actionText: 'Start Packing',
          nextStatus: 'packing' as OrderStatus,
          btnBg: Palette.terracotta,
        };
      case 'packing':
        return {
          actionText: 'Mark Ready for Pickup',
          nextStatus: 'ready' as OrderStatus,
          btnBg: '#0284C7',
        };
      case 'ready':
        return {
          actionText: 'Hand to Delivery Rider',
          nextStatus: 'out_for_delivery' as OrderStatus,
          btnBg: Palette.mustardDark,
        };
      case 'out_for_delivery':
        return {
          actionText: 'Mark as Delivered',
          nextStatus: 'delivered' as OrderStatus,
          btnBg: Palette.sage,
        };
      case 'delivered':
        return null;
      default:
        return null;
    }
  };

  const nextAction = getNextActionConfig();

  return (
    <View style={[styles.card, Shadows.soft]}>
      {/* Top Header */}
      <View style={styles.topRow}>
        <View style={styles.orderIdGroup}>
          <Package size={16} color={Palette.charcoal} />
          <Text style={styles.orderNumberText}>#{order.orderNumber}</Text>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: currentBadge.bg }]}>
          <View style={[styles.statusDot, { backgroundColor: currentBadge.dotColor }]} />
          <Text style={[styles.statusLabelText, { color: currentBadge.color }]}>
            {currentBadge.label}
          </Text>
        </View>
      </View>

      {/* Customer & Location */}
      <View style={styles.customerBox}>
        <View style={styles.customerRow}>
          <User size={13} color={Palette.charcoalMuted} />
          <Text style={styles.customerName}>{order.customerName}</Text>
          <Text style={styles.customerTime}>• {order.createdAt}</Text>
        </View>
        <View style={styles.addressRow}>
          <MapPin size={13} color={Palette.charcoalMuted} />
          <Text style={styles.addressText} numberOfLines={1}>
            {order.customerAddress}
          </Text>
        </View>
      </View>

      {/* Items Summary */}
      <View style={styles.itemsList}>
        {order.items.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <Text style={styles.itemQuantityText}>{item.quantity}x</Text>
            <Text style={styles.itemNameText} numberOfLines={1}>
              {item.product.name} ({item.product.weight})
            </Text>
            <Text style={styles.itemPriceText}>₹{item.product.price * item.quantity}</Text>
          </View>
        ))}
      </View>

      {/* Total & Payment Mode */}
      <View style={styles.totalRow}>
        <View>
          <Text style={styles.totalLabel}>
            {order.items.reduce((sum, i) => sum + i.quantity, 0)} Items • Total Bill
          </Text>
          <Text style={styles.totalAmount}>₹{order.total}</Text>
        </View>
        <View style={styles.paymentBadge}>
          <Text style={styles.paymentText}>
            {order.paymentMethod.toUpperCase()} PAID
          </Text>
        </View>
      </View>

      {/* Action Workflow Button */}
      {nextAction && (
        <View style={styles.actionRow}>
          {order.status === 'placed' && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => advanceOrderStatus(order.id, 'cancelled')}
              style={styles.rejectBtn}>
              <Text style={styles.rejectText}>Reject</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => advanceOrderStatus(order.id, nextAction.nextStatus)}
            style={[
              styles.acceptBtn,
              { backgroundColor: nextAction.btnBg },
              order.status === 'placed' ? { flex: 2 } : { flex: 1 },
            ]}>
            <Text style={styles.acceptText}>{nextAction.actionText}</Text>
            <ArrowRight size={14} color={Palette.white} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      )}

      {order.status === 'delivered' && (
        <View style={styles.completedBanner}>
          <CheckCircle size={14} color={Palette.sage} />
          <Text style={styles.completedText}>Order successfully completed</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    marginBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  orderIdGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  orderNumberText: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: Palette.charcoal,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusLabelText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  customerBox: {
    backgroundColor: Palette.sandLight,
    padding: 10,
    borderRadius: 12,
    marginVertical: 10,
    gap: 4,
  },
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  customerName: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  customerTime: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalSubtle,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  addressText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Palette.charcoalMuted,
    flex: 1,
  },
  itemsList: {
    gap: 6,
    paddingVertical: 6,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemQuantityText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.terracotta,
    width: 26,
  },
  itemNameText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    color: Palette.charcoal,
    flex: 1,
  },
  itemPriceText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12.5,
    fontWeight: '700',
    color: Palette.charcoal,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 4,
    borderTopWidth: 1,
    borderColor: Palette.surfaceBorder,
  },
  totalLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: Palette.charcoalMuted,
  },
  totalAmount: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 18,
    fontWeight: '900',
    color: Palette.charcoal,
  },
  paymentBadge: {
    backgroundColor: Palette.sandBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  paymentText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    fontWeight: '800',
    color: Palette.charcoalMuted,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  rejectBtn: {
    flex: 1,
    backgroundColor: Palette.dangerLight,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectText: {
    fontFamily: Typography.fontFamily,
    color: Palette.danger,
    fontSize: 13,
    fontWeight: '700',
  },
  acceptBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  acceptText: {
    fontFamily: Typography.fontFamily,
    color: Palette.white,
    fontSize: 13,
    fontWeight: '800',
  },
  completedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.sageLight,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 10,
    gap: 6,
  },
  completedText: {
    fontFamily: Typography.fontFamily,
    color: Palette.sage,
    fontSize: 12,
    fontWeight: '700',
  },
});
