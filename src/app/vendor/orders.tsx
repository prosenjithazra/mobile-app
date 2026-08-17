import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Package, CheckCircle, Clock, AlertCircle } from 'lucide-react-native';
import { Palette, Typography, Radius } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { VendorOrderCard } from '@/components/vendor/VendorOrderCard';
import { OrderStatus } from '@/types';

export default function VendorOrdersScreen() {
  const router = useRouter();
  const { orders } = useApp();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'packing' | 'delivered'>('all');

  const filteredOrders = orders.filter((order) => {
    if (selectedFilter === 'pending') return order.status === 'placed' || order.status === 'accepted';
    if (selectedFilter === 'packing') return order.status === 'packing' || order.status === 'ready' || order.status === 'out_for_delivery';
    if (selectedFilter === 'delivered') return order.status === 'delivered';
    return true;
  });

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
          <Text style={styles.headerTitle}>Vendor Order Queue</Text>
          <Text style={styles.headerSubtitle}>Maa Durga Stores • Live Orders</Text>
        </View>

        <View style={styles.orderCountPill}>
          <Text style={styles.orderCountText}>{orders.length}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filtersRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScroll}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('all')}
            style={[styles.filterChip, selectedFilter === 'all' && styles.filterChipActive]}>
            <Text style={[styles.filterText, selectedFilter === 'all' && styles.filterTextActive]}>
              All ({orders.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('pending')}
            style={[styles.filterChip, selectedFilter === 'pending' && styles.filterChipActive]}>
            <AlertCircle size={12} color={selectedFilter === 'pending' ? Palette.white : Palette.terracotta} />
            <Text style={[styles.filterText, selectedFilter === 'pending' && styles.filterTextActive]}>
              New Orders ({orders.filter((o) => o.status === 'placed' || o.status === 'accepted').length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('packing')}
            style={[styles.filterChip, selectedFilter === 'packing' && styles.filterChipActive]}>
            <Clock size={12} color={selectedFilter === 'packing' ? Palette.white : Palette.mustardDark} />
            <Text style={[styles.filterText, selectedFilter === 'packing' && styles.filterTextActive]}>
              In Progress
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('delivered')}
            style={[styles.filterChip, selectedFilter === 'delivered' && styles.filterChipActive]}>
            <CheckCircle size={12} color={selectedFilter === 'delivered' ? Palette.white : Palette.sage} />
            <Text style={[styles.filterText, selectedFilter === 'delivered' && styles.filterTextActive]}>
              Completed
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Orders List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {filteredOrders.map((order) => (
          <VendorOrderCard key={order.id} order={order} />
        ))}

        {filteredOrders.length === 0 && (
          <View style={styles.emptyBox}>
            <Package size={44} color={Palette.charcoalSubtle} />
            <Text style={styles.emptyTitle}>No orders in this queue</Text>
            <Text style={styles.emptySub}>
              New incoming customer orders will appear here in real time.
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
  orderCountPill: {
    backgroundColor: Palette.terracottaLight,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  orderCountText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
    color: Palette.terracottaDark,
  },
  filtersRow: {
    marginVertical: 10,
  },
  filtersScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    gap: 6,
  },
  filterChipActive: {
    backgroundColor: Palette.charcoal,
    borderColor: Palette.charcoal,
  },
  filterText: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.charcoalMuted,
  },
  filterTextActive: {
    color: Palette.white,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },
  emptyBox: {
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
  },
});
