import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Store, Package, ShoppingBag, TrendingUp, User } from 'lucide-react-native';
import { Palette, Typography, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export type VendorTabType = 'dashboard' | 'orders' | 'products' | 'analytics' | 'profile';

interface VendorBottomBarProps {
  activeTab?: VendorTabType;
}

export const VendorBottomBar: React.FC<VendorBottomBarProps> = ({ activeTab }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { orders } = useApp();

  const pendingOrdersCount = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'cancelled'
  ).length;

  const isIOS = Platform.OS === 'ios';
  const bottomInset = insets.bottom;

  const bottomPadding = isIOS
    ? (bottomInset > 0 ? bottomInset : 24)
    : (bottomInset > 0 ? bottomInset + 4 : 8);

  const tabBarHeight = isIOS
    ? (bottomInset > 0 ? 56 + bottomInset : 82)
    : (bottomInset > 0 ? 56 + bottomInset + 4 : 66);

  const tabs: Array<{
    id: VendorTabType;
    label: string;
    route: string;
    icon: (color: string, focused: boolean) => React.ReactNode;
    badge?: number;
  }> = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      route: '/vendor/dashboard',
      icon: (color, focused) => <Store size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
    {
      id: 'orders',
      label: 'Orders',
      route: '/vendor/orders',
      icon: (color, focused) => <Package size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    {
      id: 'products',
      label: 'Products',
      route: '/vendor/products',
      icon: (color, focused) => <ShoppingBag size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      route: '/vendor/analytics',
      icon: (color, focused) => <TrendingUp size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
    {
      id: 'profile',
      label: 'Shop',
      route: '/vendor/profile',
      icon: (color, focused) => <User size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
  ];

  const handleTabPress = (route: string) => {
    router.push(route as any);
  };

  return (
    <View
      style={[
        styles.container,
        {
          height: tabBarHeight,
          paddingBottom: bottomPadding,
        },
        Shadows.soft,
      ]}>
      {tabs.map((tab) => {
        const isFocused = activeTab === tab.id;
        const color = isFocused ? Palette.terracotta : Palette.charcoalSubtle;

        return (
          <TouchableOpacity
            key={tab.id}
            activeOpacity={0.75}
            onPress={() => handleTabPress(tab.route)}
            style={styles.tabItem}>
            <View style={styles.iconWrapper}>
              {tab.icon(color, isFocused)}
              {tab.badge !== undefined && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{tab.badge}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#EFEAE1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 6,
    paddingHorizontal: 14,
    width: '100%',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    position: 'relative',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 2,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: Palette.terracotta,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    fontWeight: '800',
    color: Palette.white,
  },
});
