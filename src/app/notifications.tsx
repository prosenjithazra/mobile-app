import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Bell,
  CheckCheck,
  Package,
  Tag,
  Store,
  CheckCircle2,
  Sparkles,
} from 'lucide-react-native';
import { Palette, Typography, Radius, Shadows } from '@/constants/theme';
import { CustomerBottomBar } from '@/components/navigation/CustomerBottomBar';
import { useApp } from '@/context/AppContext';
import { NotificationItem } from '@/types';

export default function NotificationsScreen() {
  const router = useRouter();
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, cartItemCount } = useApp();

  const getNotifIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Package':
        return <Package size={18} color={Palette.terracotta} />;
      case 'Tag':
        return <Tag size={18} color={Palette.mustardDark} />;
      case 'Store':
        return <Store size={18} color={Palette.sage} />;
      case 'CheckCircle2':
        return <CheckCircle2 size={18} color={Palette.sage} />;
      case 'Sparkles':
      default:
        return <Sparkles size={18} color={Palette.terracotta} />;
    }
  };

  const handleNotificationPress = (notif: NotificationItem) => {
    markNotificationAsRead(notif.id);
    if (notif.orderId) {
      router.push(`/orders/track/${notif.orderId}`);
    }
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
          <Text style={styles.headerTitle}>Notifications</Text>
          <Text style={styles.headerSubtitle}>বিজ্ঞপ্তি ও আপডেট</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={markAllNotificationsAsRead}
          style={styles.markReadBtn}>
          <CheckCheck size={18} color={Palette.terracotta} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: cartItemCount > 0 ? 80 : 16 },
        ]}>
        <View style={styles.notificationsList}>
          {notifications.map((notif) => (
            <TouchableOpacity
              key={notif.id}
              activeOpacity={0.8}
              onPress={() => handleNotificationPress(notif)}
              style={[
                styles.notifCard,
                !notif.read && styles.notifCardUnread,
                Shadows.soft,
              ]}>
              <View
                style={[
                  styles.iconBox,
                  !notif.read ? styles.iconBoxUnread : styles.iconBoxRead,
                ]}>
                {getNotifIcon(notif.iconName)}
              </View>

              <View style={styles.notifTextCol}>
                <View style={styles.notifTopRow}>
                  <Text style={styles.notifTitle} numberOfLines={1}>
                    {notif.title}
                  </Text>
                  <Text style={styles.notifTime}>{notif.timeAgo}</Text>
                </View>

                <Text style={styles.notifMessage}>{notif.message}</Text>
              </View>

              {!notif.read && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Customer Bottom Navigation Bar */}
      <CustomerBottomBar />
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
  markReadBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.sandBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 16,
  },
  notificationsList: {
    gap: 10,
  },
  notifCard: {
    backgroundColor: Palette.cardBg,
    borderRadius: Radius.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    borderColor: Palette.surfaceBorder,
    position: 'relative',
  },
  notifCardUnread: {
    backgroundColor: '#FCFAF6',
    borderColor: '#EBDDC9',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxUnread: {
    backgroundColor: Palette.terracottaLight,
  },
  iconBoxRead: {
    backgroundColor: Palette.sandBg,
  },
  notifTextCol: {
    flex: 1,
  },
  notifTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontFamily: Typography.serifFontFamily,
    fontSize: 14,
    fontWeight: '800',
    color: Palette.charcoal,
    flex: 1,
    paddingRight: 6,
  },
  notifTime: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: Palette.charcoalSubtle,
  },
  notifMessage: {
    fontFamily: Typography.fontFamily,
    fontSize: 12,
    color: Palette.charcoalMuted,
    lineHeight: 16,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.terracotta,
    position: 'absolute',
    top: 14,
    right: 14,
  },
});
