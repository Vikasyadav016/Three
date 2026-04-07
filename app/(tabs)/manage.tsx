import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

const ManageScreen = () => {
  const [selectedAction, setSelectedAction] = useState(null);
  const [wateringModal, setWateringModal] = useState(false);
  const [pesticideModal, setPesticideModal] = useState(false);
  const [waterAmount, setWaterAmount] = useState('');
  const [pesticideType, setPesticideType] = useState('');
  const [pesticideAmount, setPesticideAmount] = useState('');

  // Quick Actions for Crop Management
  const quickActions = [
    {
      id: 1,
      icon: 'water',
      title: 'Water Crop',
      subtitle: 'Add water to crops',
      color: Colors.sky,
      action: () => setWateringModal(true),
      hoverText: 'Click to record watering your crops',
    },
    {
      id: 2,
      icon: 'bug',
      title: 'Pest Control',
      subtitle: 'Apply pesticides',
      color: Colors.accent,
      action: () => setPesticideModal(true),
      hoverText: 'Click to apply pest control measures',
    },
    {
      id: 3,
      icon: 'leaf',
      title: 'Check Health',
      subtitle: 'Monitor crop health',
      color: Colors.secondary,
      action: () => Alert.alert('Crop Health', 'Use camera to scan crop health'),
      hoverText: 'Click to check if crops are healthy',
    },
    {
      id: 4,
      icon: 'sunny',
      title: 'Weather Check',
      subtitle: 'Current weather',
      color: Colors.primary,
      action: () => Alert.alert('Weather', 'Check weather for farming activities'),
      hoverText: 'Click to see weather conditions',
    },
    {
      id: 5,
      icon: 'analytics',
      title: 'Growth Track',
      subtitle: 'Monitor growth',
      color: Colors.earth,
      action: () => Alert.alert('Growth Tracking', 'Track your crop growth progress'),
      hoverText: 'Click to monitor crop growth stages',
    },
    {
      id: 6,
      icon: 'calendar',
      title: 'Schedule',
      subtitle: 'Plan activities',
      color: Colors.primary,
      action: () => Alert.alert('Schedule', 'Plan your farming activities'),
      hoverText: 'Click to schedule farming tasks',
    },
  ];

  // Recent Activities
  const recentActivities = [
    { id: 1, type: 'watering', message: 'Watered wheat field - 50 liters', time: '2 hours ago', icon: 'water' },
    { id: 2, type: 'pesticide', message: 'Applied neem oil to cotton - 2 liters', time: '1 day ago', icon: 'bug' },
    { id: 3, type: 'health', message: 'Checked maize health - Good condition', time: '2 days ago', icon: 'leaf' },
  ];

  const handleWateringSubmit = () => {
    if (!waterAmount) {
      Alert.alert('Error', 'Please enter water amount');
      return;
    }
    Alert.alert('Success', `Recorded ${waterAmount} liters of water added to crops`);
    setWateringModal(false);
    setWaterAmount('');
  };

  const handlePesticideSubmit = () => {
    if (!pesticideType || !pesticideAmount) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    Alert.alert('Success', `Recorded ${pesticideAmount} liters of ${pesticideType} applied`);
    setPesticideModal(false);
    setPesticideType('');
    setPesticideAmount('');
  };

  const renderActionCard = (action: any) => (
    <TouchableOpacity
      key={action.id}
      style={[styles.actionCard, { borderTopColor: action.color }]}
      onPress={action.action}
      onLongPress={() => Alert.alert(action.title, action.hoverText)}
    >
      <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
        <Ionicons name={action.icon as any} size={32} color="#fff" />
      </View>
      <Text style={styles.actionTitle}>{action.title}</Text>
      <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
      <Text style={styles.hoverHint}>Tap & hold for help</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🌾 Manage Crops</Text>
          <Text style={styles.headerSubtitle}>Care for your crops daily</Text>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map(renderActionCard)}
          </View>
        </View>

        {/* Today's Tasks */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Today's Tasks</Text>
          <View style={styles.taskCard}>
            <View style={styles.taskItem}>
              <Ionicons name="water" size={24} color={Colors.sky} />
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>Water Wheat Field</Text>
                <Text style={styles.taskDesc}>50 liters needed</Text>
              </View>
              <TouchableOpacity style={styles.taskButton}>
                <Text style={styles.taskButtonText}>Done</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.taskItem}>
              <Ionicons name="bug" size={24} color={Colors.accent} />
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>Check for Pests</Text>
                <Text style={styles.taskDesc}>Inspect cotton plants</Text>
              </View>
              <TouchableOpacity style={styles.taskButton}>
                <Text style={styles.taskButtonText}>Check</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Recent Activities</Text>
          {recentActivities.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <View style={styles.activityIcon}>
                <Ionicons name={activity.icon as any} size={20} color={Colors.primary} />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityMessage}>{activity.message}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Crop Health Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌱 Crop Health</Text>
          <View style={styles.healthGrid}>
            <View style={[styles.healthCard, { borderLeftColor: Colors.secondary }]}>
              <Text style={styles.healthEmoji}>🌾</Text>
              <Text style={styles.healthTitle}>Wheat</Text>
              <Text style={[styles.healthStatus, { color: Colors.secondary }]}>Healthy</Text>
            </View>

            <View style={[styles.healthCard, { borderLeftColor: Colors.accent }]}>
              <Text style={styles.healthEmoji}>🌽</Text>
              <Text style={styles.healthTitle}>Maize</Text>
              <Text style={[styles.healthStatus, { color: Colors.accent }]}>Monitor</Text>
            </View>

            <View style={[styles.healthCard, { borderLeftColor: Colors.primary }]}>
              <Text style={styles.healthEmoji}>🧵</Text>
              <Text style={styles.healthTitle}>Cotton</Text>
              <Text style={[styles.healthStatus, { color: Colors.primary }]}>Good</Text>
            </View>
          </View>
        </View>

        {/* Tips Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 Farming Tips</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color={Colors.accent} />
            <Text style={styles.tipText}>
              Water your crops early morning or evening to reduce water loss. Check soil moisture before watering.
            </Text>
          </View>
        </View>

      </ScrollView>

      {/* Watering Modal */}
      <Modal visible={wateringModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>💧 Record Watering</Text>

            <Text style={styles.modalLabel}>Water Amount (Liters)</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter amount"
              keyboardType="numeric"
              value={waterAmount}
              onChangeText={setWaterAmount}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setWateringModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSubmitButton}
                onPress={handleWateringSubmit}
              >
                <Text style={styles.modalSubmitText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Pesticide Modal */}
      <Modal visible={pesticideModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🐛 Apply Pesticide</Text>

            <Text style={styles.modalLabel}>Pesticide Type</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g., Neem Oil, Insecticide"
              value={pesticideType}
              onChangeText={setPesticideType}
            />

            <Text style={styles.modalLabel}>Amount (Liters)</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter amount"
              keyboardType="numeric"
              value={pesticideAmount}
              onChangeText={setPesticideAmount}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setPesticideModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSubmitButton}
                onPress={handlePesticideSubmit}
              >
                <Text style={styles.modalSubmitText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

export default ManageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },

  // Header
  header: {
    marginBottom: 24,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },

  // Section
  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
  },

  // Actions Grid
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderTopWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
    textAlign: 'center',
  },

  actionSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },

  hoverHint: {
    fontSize: 10,
    color: '#999',
    fontStyle: 'italic',
  },

  // Tasks
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  taskContent: {
    flex: 1,
    marginLeft: 12,
  },

  taskTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },

  taskDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },

  taskButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  taskButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  // Activities
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },

  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f8f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  activityContent: {
    flex: 1,
  },

  activityMessage: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },

  activityTime: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },

  // Health Grid
  healthGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  healthCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  healthEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },

  healthTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },

  healthStatus: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Tips
  tipCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  tipText: {
    fontSize: 13,
    color: '#555',
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 20,
    textAlign: 'center',
  },

  modalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
  },

  modalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  modalCancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  modalCancelText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },

  modalSubmitButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  modalSubmitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
