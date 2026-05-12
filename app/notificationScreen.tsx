import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
} from 'react-native';
import { FlatList, Swipeable, ScrollView } from 'react-native-gesture-handler';
import Loader from '@/components/ui/Loader';
import NoDataFound from '@/components/ui/NoDataFound';
import AnimatedReanimated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import PageHeader from '@/components/ui/PageHeader';
import { Colors } from '@/constants/colors';
import { apiDeleteNotification, apiGetNotifications, apiUpdateNotification } from '@/services/api';
import { useToast } from '@/components/ui/ToastProvider';

type TabType = 'all' | 'read' | 'unread' | 'deleted' | 'flagged';

type Notification = {
  id: string;
  title: string;
  sender: string;
  relatedTo: string;
  time: string;
  status: 'read' | 'unread' | 'deleted';
  flagged?: boolean;
  details: string;
  pendingFrom: string;
};
const initialData: Notification[] = [
  {
    id: '1',
    title: 'Irrigation Needed',
    sender: 'AI System',
    relatedTo: 'Maize Field',
    time: '2h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Maize field needs immediate irrigation due to low soil moisture.',
  },
  {
    id: '2',
    title: 'Pest Alert',
    sender: 'Crop AI',
    relatedTo: 'Cotton Field',
    time: '1d ago',
    status: 'read',
    pendingFrom: 'Yesterday',
    details: 'Minor pest activity detected in cotton field.',
  },
  {
    id: '3',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '4',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '5',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '6',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '7',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '8',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '9',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '10',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '11',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '12',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '13',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '14',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
  {
    id: '15',
    title: 'Weather Warning',
    sender: 'Weather Dept',
    relatedTo: 'All Crops',
    time: '3h ago',
    status: 'unread',
    pendingFrom: 'Today',
    details: 'Heavy rain expected in 24 hours.',
  },
];

export default function NotificationScreen() {
  const { showToast } = useToast();
  const [data, setData] = useState<Notification[]>([]);
  const [tab, setTab] = useState<TabType>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState<Notification | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [loading, setLoading] = useState(true);

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true);
        const { notifications } = await apiGetNotifications();
        setData(notifications || []);
      } catch (error: any) {
        showToast(error.message || 'Unable to load notifications.', 'error');
        setData(initialData);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, []);

  const notificationCount = data.filter(i => i.status === 'unread').length;

  const markAllRead = async () => {
    const unreadNotifications = data.filter((item) => item.status === 'unread');
    try {
      await Promise.all(
        unreadNotifications.map((item) =>
          apiUpdateNotification(item.id, { status: 'read' })
        )
      );
      setData((prev) => prev.map((item) => ({ ...item, status: 'read' })));
    } catch (error: any) {
      showToast(error.message || 'Unable to mark all as read.', 'error');
    }
  };

  const toggleFlag = async (id: string) => {
    const item = data.find((notification) => notification.id === id);
    if (!item) return;

    try {
      const updated = await apiUpdateNotification(id, { flagged: !item.flagged });
      setData((prev) => prev.map((notif) =>
        notif.id === id ? { ...notif, flagged: updated.notification.flagged } : notif
      ));
    } catch (error: any) {
      showToast(error.message || 'Unable to update flag.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiDeleteNotification(id);
      setData((prev) => prev.map((item) =>
        item.id === id ? { ...item, status: 'deleted' } : item
      ));
    } catch (error: any) {
      showToast(error.message || 'Unable to delete notification.', 'error');
    }
  };

  const filteredData = data.filter(item => {
    if (tab === 'all') return item.status !== 'deleted';
    if (tab === 'flagged') return item.flagged;
    return item.status === tab;
  });

  const openModal = (item: Notification) => {
    setSelected(item);
    setModalVisible(true);
  };
  // SCROLL TOP
  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const renderRightActions = (id: string) => (
    <TouchableOpacity
      onPress={() => handleDelete(id)}
      style={styles.deleteAction}
    >
      <Ionicons name="trash" size={18} color="#fff" />
      <Text style={{ color: '#fff', fontSize: 11 }}>Delete</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* TOP SECTION */}
      <View style={styles.topSection}>

        {/* HEADER */}

        <PageHeader title='All Notifications' />

        {/* <View style={styles.badgeWrapper}>
          <Ionicons name="notifications-outline" size={22} color="#fff" />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </View> */}


        {/* MARK ALL */}
        <TouchableOpacity onPress={markAllRead} style={styles.markAll}>
          <Text style={{ color: Colors.earth, fontSize: 12 }}>
            Mark all as read
          </Text>
        </TouchableOpacity>

        {/* TABS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContainer}
        >
          {[
            { key: 'all', color: '#2563EB' },
            { key: 'read', color: '#16A34A' },
            { key: 'unread', color: '#F59E0B' },
            { key: 'deleted', color: '#EF4444' },
            { key: 'flagged', color: '#8B5CF6' },
          ].map(t => (
            <TouchableOpacity
              key={t.key}
              onPress={() => setTab(t.key as TabType)}
              style={[
                styles.tab,
                tab === t.key && { backgroundColor: t.color },
              ]}
            >
              <Text style={{ color: tab === t.key ? '#fff' : '#333', fontSize: 12 }}>
                {t.key.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

      </View>

      {/* LIST */}
      <Loader visible={loading} text="Loading notifications..." />
      <FlatList
        ref={flatListRef}
        data={filteredData}
        keyExtractor={item => item.id}
        onScroll={(e) => {
          setShowTopBtn(e.nativeEvent.contentOffset.y > 200);
        }}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: 80,
        }}
        ListEmptyComponent={
          <NoDataFound
            title="No notifications found"
            subtitle="Your alerts will appear here once available."
            icon="notifications-off-outline"
          />
        }
        renderItem={({ item, index }) => (
          <AnimatedReanimated.View entering={FadeInDown.delay(index * 60)}>
            <Swipeable renderRightActions={() => renderRightActions(item.id)}>

              <View style={styles.card}>

                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.sub}>
                    {item.relatedTo} • {item.time}
                  </Text>
                </View>

                <View style={styles.actionsRow}>

                  <TouchableOpacity
                    onPress={() => openModal(item)}
                    style={styles.actionItem}
                  >
                    <Ionicons name="eye-outline" size={18} color={Colors.primary} />
                    <Text style={styles.actionText}>Show</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => toggleFlag(item.id)}
                    style={styles.actionItem}
                  >
                    <Ionicons
                      name={item.flagged ? "flag" : "flag-outline"}
                      size={18}
                      color="#8B5CF6"
                    />
                    <Text style={styles.actionText}>Flag</Text>
                  </TouchableOpacity>

                </View>

              </View>

            </Swipeable>
          </AnimatedReanimated.View>
        )}
      />

      {/* SCROLL TO TOP BUTTON */}
      {showTopBtn && (
        <TouchableOpacity style={styles.topBtn} onPress={scrollToTop}>
          <Ionicons name="arrow-up" size={20} color="#fff" />
        </TouchableOpacity>
      )}

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>{selected?.title}</Text>
            <Text>Sender: {selected?.sender}</Text>
            <Text>Details: {selected?.details}</Text>

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.closeBtn}
            >
              <Text style={{ color: '#fff' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF8',
  },

  topSection: {
    backgroundColor: '#F8FDF8',
    paddingBottom: 6,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 12,
    elevation: 2,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },

  badgeWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    paddingHorizontal: 5,
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },

  markAll: {
    marginLeft: 16,
    marginBottom: 6,
  },

  tabsContainer: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },

  tab: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    marginRight: 6,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },

  sub: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },

  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  actionItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionText: {
    fontSize: 10,
    color: '#444',
  },

  deleteAction: {
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    borderRadius: 12,
    marginBottom: 10,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
  },

  emptyText: {
    marginTop: 10,
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '500',
  },

  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },

  modal: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },

  closeBtn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  topBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});