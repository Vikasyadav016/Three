import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
} from 'react-native';
import { FlatList, Swipeable } from 'react-native-gesture-handler';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import BackCTA from '@/components/ui/BackCTA';
import { Colors } from '@/constants/colors';

type TabType = 'all' | 'read' | 'unread' | 'deleted';

type Notification = {
  id: string;
  title: string;
  sender: string;
  relatedTo: string;
  time: string;
  status: 'read' | 'unread' | 'deleted';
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
];

export default function NotificationScreen() {
  const [data, setData] = useState<Notification[]>(initialData);
  const [tab, setTab] = useState<TabType>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState<Notification | null>(null);

  const notificationCount = data.filter(i => i.status === 'unread').length;

  // MARK ALL AS READ
  const markAllRead = () => {
    setData(prev =>
      prev.map(item =>
        item.status === 'unread' ? { ...item, status: 'read' } : item
      )
    );
  };

  // DELETE
  const handleDelete = (id: string) => {
    setData(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: 'deleted' } : item
      )
    );
  };

  // FILTER DATA
  const filteredData = data.filter(item => {
    if (tab === 'all') return item.status !== 'deleted';
    return item.status === tab;
  });

  // MODAL OPEN
  const openModal = (item: Notification) => {
    setSelected(item);
    setModalVisible(true);
  };

  // SWIPE DELETE UI
  const renderRightActions = (id: string) => (
    <TouchableOpacity
      onPress={() => handleDelete(id)}
      style={styles.deleteAction}
    >
      <Ionicons name="trash" size={18} color="#fff" />
      <Text style={{ color: '#fff', fontSize: 11 }}>Delete</Text>
    </TouchableOpacity>
  );

  // RENDER ITEM
  const renderItem = ({ item, index }: any) => (
    <Animated.View entering={FadeInDown.delay(index * 80)}>
      <Swipeable renderRightActions={() => renderRightActions(item.id)}>
        <View style={styles.card}>
          
          {/* LEFT */}
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.sub}>
              {item.relatedTo} • {item.time}
            </Text>
          </View>

          {/* ACTIONS */}
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => openModal(item)}
              style={styles.actionBtn}
            >
              <Ionicons name="eye-outline" size={18} color={Colors.primary} />
              <Text style={styles.actionText}>Show</Text>
            </TouchableOpacity>
          </View>

        </View>
      </Swipeable>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <BackCTA />

        <Text style={styles.headerTitle}>All Notifications</Text>

        <View style={styles.badgeWrapper}>
          <Ionicons name="notifications-outline" size={22} color="#fff" />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </View>
      </View>

      {/* MARK ALL READ */}
      <TouchableOpacity onPress={markAllRead} style={styles.markAll}>
        <Text style={{ color: '#2563EB', fontSize: 12 }}>
          Mark all as read
        </Text>
      </TouchableOpacity>

      {/* TABS */}
      <View style={styles.tabs}>
        {['all', 'read', 'unread', 'deleted'].map((t: any) => (
          <TouchableOpacity
            key={t}
            onPress={() => setTab(t)}
            style={[
              styles.tab,
              tab === t && { backgroundColor: '#2563EB' },
            ]}
          >
            <Text style={{ color: tab === t ? '#fff' : '#333' }}>
              {t.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 12 }}
      />

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modal}>

            <Text style={styles.modalTitle}>
              {selected?.title}
            </Text>

            <Text style={styles.modalText}>
              Sender: {selected?.sender}
            </Text>
            <Text style={styles.modalText}>
              Related: {selected?.relatedTo}
            </Text>
            <Text style={styles.modalText}>
              Pending: {selected?.pendingFrom}
            </Text>
            <Text style={styles.modalText}>
              Details: {selected?.details}
            </Text>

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
  container: { flex: 1, backgroundColor: '#F8FDF8' },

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
    marginBottom: 8,
  },

  tabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginHorizontal: 10,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
  },

  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    margin: 4,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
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

  actions: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionBtn: {
    alignItems: 'center',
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

  modalText: {
    fontSize: 13,
    marginBottom: 6,
  },

  closeBtn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
});