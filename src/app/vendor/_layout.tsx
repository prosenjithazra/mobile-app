import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Store, Package, ShoppingBag, TrendingUp, User } from 'lucide-react-native';
import { Palette, Typography, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function VendorLayout() {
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

  return (
    <View style={{ flex: 1, backgroundColor: Palette.ivoryBg }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarLabelPosition: 'below-icon',
          tabBarActiveTintColor: Palette.terracotta,
          tabBarInactiveTintColor: Palette.charcoalSubtle,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderColor: '#EFEAE1',
            height: tabBarHeight,
            paddingTop: 6,
            paddingBottom: bottomPadding,
            paddingHorizontal: 14,
            ...Shadows.soft,
          },
          tabBarItemStyle: {
            paddingHorizontal: 2,
          },
        }}>
        <Tabs.Screen
          name="dashboard"
          options={{
            title: 'Dashboard',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Dashboard</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <Store size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: 'Orders',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Orders</Text>
            ),
            tabBarBadge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
            tabBarBadgeStyle: styles.badgeStyle,
            tabBarIcon: ({ color, focused }) => (
              <Package size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="products"
          options={{
            title: 'Products',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Products</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <ShoppingBag size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="analytics"
          options={{
            title: 'Analytics',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Analytics</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <TrendingUp size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Shop Profile',
            tabBarLabel: ({ color }) => (
              <Text style={[styles.tabBarLabel, { color }]}>Shop</Text>
            ),
            tabBarIcon: ({ color, focused }) => (
              <User size={21} color={color} strokeWidth={focused ? 2.5 : 2} />
            ),
          }}
        />
        <Tabs.Screen
          name="add-product"
          options={{
            href: null,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="edit-product/[id]"
          options={{
            href: null,
            headerShown: false,
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 2,
  },
  badgeStyle: {
    backgroundColor: Palette.terracotta,
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    fontWeight: '800',
    color: Palette.white,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
  },
});
