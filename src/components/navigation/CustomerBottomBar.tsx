import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Store, Search, ShoppingBag, User } from 'lucide-react-native';
import { Palette, Typography, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export type CustomerTabType = 'home' | 'stores' | 'search' | 'orders' | 'profile';

interface CustomerBottomBarProps {
  activeTab?: CustomerTabType;
}

export const CustomerBottomBar: React.FC<CustomerBottomBarProps> = ({ activeTab }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { orders } = useApp();

  const activeOrdersCount = orders.filter(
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
    id: CustomerTabType;
    label: string;
    route: string;
    icon: (color: string, focused: boolean) => React.ReactNode;
    badge?: number;
  }> = [
    {
      id: 'home',
      label: 'Home',
      route: '/(tabs)',
      icon: (color, focused) => <Home size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
    {
      id: 'stores',
      label: 'Stores',
      route: '/(tabs)/stores',
      icon: (color, focused) => <Store size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
    {
      id: 'search',
      label: 'Search',
      route: '/(tabs)/search',
      icon: (color, focused) => <Search size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
    },
    {
      id: 'orders',
      label: 'Orders',
      route: '/(tabs)/orders',
      icon: (color, focused) => <ShoppingBag size={21} color={color} strokeWidth={focused ? 2.5 : 2} />,
      badge: activeOrdersCount > 0 ? activeOrdersCount : undefined,
    },
    {
      id: 'profile',
      label: 'Profile',
      route: '/(tabs)/profile',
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
