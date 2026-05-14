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
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';

const ManageScreen = () => {
  const router = useRouter();
  const { t } = useLocalization();
  const [selectedAction, setSelectedAction] = useState(null);
  const [wateringModal, setWateringModal] = useState(false);
  const [pesticideModal, setPesticideModal] = useState(false);
  const [waterAmount, setWaterAmount] = useState('');
  const [pesticideType, setPesticideType] = useState('');
  const [pesticideAmount, setPesticideAmount] = useState('');

  // Main Crops Data
  const [mainCrops] = useState([
    { id: 1, name: '🌾 Wheat', area: '5 acres', status: 'Healthy', plantedDate: '2024-01-15' },
    { id: 2, name: '🌽 Maize', area: '4 acres', status: 'Needs Water', plantedDate: '2024-02-01' },
    { id: 3, name: '🧵 Cotton', area: '3 acres', status: 'Pest Alert', plantedDate: '2024-01-20' },
    { id: 4, name: '🌾 Rice', area: '2 acres', status: 'Healthy', plantedDate: '2024-03-01' },
    { id: 5, name: '🍬 Sugarcane', area: '3 acres', status: 'Healthy', plantedDate: '2024-01-10' },
    { id: 6, name: '🌼 Mustard', area: '1.5 acres', status: 'Needs Fertilizer', plantedDate: '2024-02-15' },
  ]);

  // Quick Actions for Crop Management
  const quickActions = [
    {
      id: 1,
      icon: 'water',
      title: t('manage.waterCrop'),
      subtitle: t('manage.waterCrop'),
      color: Colors.sky,
      action: () => setWateringModal(true),
      hoverText: t('manage.tapHoldForHelp'),
    },
    {
      id: 2,
      icon: 'bug',
      title: t('manage.pestControl'),
      subtitle: t('manage.pestControl'),
      color: Colors.accent,
      action: () => setPesticideModal(true),
      hoverText: t('manage.tapHoldForHelp'),
    },
    {
      id: 3,
      icon: 'leaf',
      title: t('manage.checkHealth'),
      subtitle: t('manage.checkHealth'),
      color: Colors.secondary,
      action: () => Alert.alert(t('manage.cropHealth'), t('manage.checkHealth')),
      hoverText: t('manage.tapHoldForHelp'),
    },
    {
      id: 4,
      icon: 'sunny',
      title: t('manage.weatherCheck'),
      subtitle: t('manage.weatherCheck'),
      color: Colors.primary,
      action: () => Alert.alert(t('manage.weatherCheck'), t('manage.weatherCheck')),
      hoverText: t('manage.tapHoldForHelp'),
    },
    {
      id: 5,
      icon: 'analytics',
      title: t('manage.growthTrack'),
      subtitle: t('manage.growthTrack'),
      color: Colors.earth,
      action: () => Alert.alert(t('manage.growthTrack'), t('manage.growthTrack')),
      hoverText: t('manage.tapHoldForHelp'),
    },
    {
      id: 6,
      icon: 'calendar',
      title: t('manage.schedule'),
      subtitle: t('manage.schedule'),
      color: Colors.primary,
      action: () => Alert.alert(t('manage.schedule'), t('manage.schedule')),
      hoverText: t('manage.tapHoldForHelp'),
    },
    {
      id: 7,
      icon: 'add-circle',
      title: t('manage.addCrops'),
      subtitle: t('manage.addMultipleCrops'),
      color: Colors.secondary,
      action: () => router.navigate('/add-crops'),
      hoverText: 'Add new crops to your farm',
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
      Alert.alert(t('common.error') || 'Error', t('manage.enterWaterAmount'));
      return;
    }
    Alert.alert(t('common.success') || 'Success', `${t('manage.recordedWaterAmount')} ${waterAmount} ${t('manage.litersAdded')}`);
    setWateringModal(false);
    setWaterAmount('');
  };

  const handlePesticideSubmit = () => {
    if (!pesticideType || !pesticideAmount) {
      Alert.alert(t('common.error') || 'Error', t('manage.fillAllFields'));
      return;
    }
    Alert.alert(
      t('common.success') || 'Success',
      `${t('manage.recordedPesticide')} ${pesticideAmount} ${t('manage.litersOf')} ${pesticideType} ${t('manage.applied')}`
    );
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
      <Text style={styles.hoverHint}>{t('manage.tapHoldForHelp')}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🌾 {t('manage.manageCrops')}</Text>
          <Text style={styles.headerSubtitle}>{t('manage.careDaily')}</Text>
        </View>

        {/* Main Crops Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🌱 {t('manage.yourMainCrops')}</Text>
            <TouchableOpacity
              style={styles.updateButton}
              onPress={() => router.navigate('/manage-crops')}
            >
              <Ionicons name="create" size={16} color="#fff" />
              <Text style={styles.updateButtonText}>{t('manage.update')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cropsGrid}>
            {mainCrops.slice(0, 6).map((crop) => (
              <View key={crop.id} style={styles.cropCard}>
                <Text style={styles.cropEmoji}>{crop.name.split(' ')[0]}</Text>
                <Text style={styles.cropName}>{crop.name.substring(crop.name.indexOf(' ') + 1)}</Text>
                <Text style={styles.cropArea}>{crop.area}</Text>
                <View style={[styles.statusIndicator, {
                  backgroundColor: crop.status === 'Healthy' ? Colors.primary :
                                 crop.status === 'Needs Water' ? Colors.sky :
                                 crop.status === 'Pest Alert' ? Colors.accent : Colors.earth
                }]} />
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => router.navigate('/all-crops')}
          >
            <Text style={styles.viewAllText}>{t('manage.viewAllCrops')}</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ {t('home.quickActions')}</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map(renderActionCard)}
          </View>
        </View>

        {/* Today's Tasks */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 {t('manage.todaysTasks')}</Text>
          <View style={styles.taskCard}>
            <View style={styles.taskItem}>
              <Ionicons name="water" size={24} color={Colors.sky} />
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>{t('manage.waterWheatField')}</Text>
                <Text style={styles.taskDesc}>{t('manage.waterYourMaize')}</Text>
              </View>
              <TouchableOpacity style={styles.taskButton}>
                <Text style={styles.taskButtonText}>{t('manage.done')}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.taskItem}>
              <Ionicons name="bug" size={24} color={Colors.accent} />
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>{t('manage.checkForPests')}</Text>
                <Text style={styles.taskDesc}>{t('manage.checkForPests')}</Text>
              </View>
              <TouchableOpacity style={styles.taskButton}>
                <Text style={styles.taskButtonText}>{t('manage.check')}</Text>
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

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  updateButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  updateButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },

  cropsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  cropCard: {
    width: '31%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  cropEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },

  cropName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 2,
  },

  cropArea: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },

  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
  },

  viewAllButton: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  viewAllText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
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
