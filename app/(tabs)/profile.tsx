import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Switch,
  Modal,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useToast } from '@/components/ui/ToastProvider';
import { useLocalization } from '@/localization/LocalizationProvider';
import { useAuth } from '@/contexts/AuthContext';
import { TextInput } from 'react-native';

const ProfileScreen = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const { t, languages, language, setLanguage, currentLanguageLabel } = useLocalization();
  const { logout, user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [farmerData, setFarmerData] = useState<any>(user ?? {
    name: 'Rajesh Kumar',
    phone: '9876543210',
    village: 'Haryana',
    landSize: '15 Acres',
    crops: ['🌾 Wheat', '🌽 Maize', '🧵 Cotton'],
    experience: '12 Years',
  });

  useEffect(() => {
    if (user) {
      setFarmerData(user);
    }
  }, [user]);

  const farmerDetails = t('profile.farmerDetails')
    .replace('{village}', farmerData.village)
    .replace('{phone}', farmerData.phone);

  const handleLogout = () => {
    logout();
  };

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const openEditModal = (field: string, currentValue: string) => {
    setEditingField(field);
    setEditValue(currentValue);
    setEditModalVisible(true);
  };

  const handleSave = () => {
    setFarmerData((prev: any) => ({
      ...prev,
      [editingField!]: editValue,
    }));

    setEditModalVisible(false);
    setEditingField(null);
  };

  const handleEditProfile = () => {
    router.push('/editProfile');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Modal
          visible={editModalVisible}
          transparent
          animationType="slide"
        >
          <View style={styles.modalOverlay}>
            <View style={styles.editModalCard}>

              {/* Header */}
              <View style={styles.modalHeader}>
                <Ionicons
                  name={
                    editingField === 'landSize'
                      ? 'map'
                      : editingField === 'crops'
                        ? 'leaf'
                        : 'briefcase'
                  }
                  size={24}
                  color={Colors.primary}
                />
                <Text style={styles.modalTitle}>
                  Update {editingField === 'landSize'
                    ? 'Land Size'
                    : editingField === 'crops'
                      ? 'Crops'
                      : 'Experience'}
                </Text>
              </View>

              {/* Input */}
              <TextInput
                value={editValue}
                onChangeText={setEditValue}
                style={styles.input}
                placeholder="Enter value"
                placeholderTextColor="#999"
              />

              {/* Buttons */}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setEditModalVisible(false)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={handleSave}
                >
                  <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </Modal>
        {/* Header */}
        <View style={styles.headerContainer}>
          {/* <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80' }}
            style={styles.headerBackground}
            imageStyle={{ borderRadius: 16 }}
            resizeMode="cover"
          > */}
            <View style={styles.profileImageContainer}>
              <Ionicons name="person-circle" size={100} color={Colors.primary} />
            </View>
          
          <Text style={styles.farmerName}>{farmerData.name}</Text>
          <Text style={styles.farmerDetails}>{farmerDetails}</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Ionicons name="pencil" color="#fff" size={16} />
            <Text style={styles.editButtonText}>{t('profile.editProfile')}</Text>
          </TouchableOpacity>
          {/* </ImageBackground> */}
        </View>

        {/* Farm Details Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>🌾 {t('profile.farmDetails')}</Text>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="map" color={Colors.primary} size={20} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>{t('profile.totalLandSize')}</Text>
              <Text style={styles.detailValue}>{farmerData.landSize}</Text>
            </View>
            <TouchableOpacity
              style={styles.updateButton}
              onPress={() => openEditModal('landSize', farmerData.landSize)}
            >
              <Text style={styles.updateText}>Update</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="leaf" color={Colors.secondary} size={20} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>{t('profile.mainCrops')}</Text>
              <Text style={styles.detailValue}>{farmerData.crops.join(', ')}</Text>
            </View>
            <TouchableOpacity
              style={styles.updateButton}
              onPress={() => openEditModal('crops', farmerData.crops.join(', '))}
            >
              <Text style={styles.updateText}>Update</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <View style={styles.detailIcon}>
                <Ionicons name="briefcase" color={Colors.earth} size={20} />
              </View>

              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>{t('profile.experience')}</Text>
                <Text style={styles.detailValue}>{farmerData.experience}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.updateButton}
              onPress={() => openEditModal('experience', farmerData.experience)}
            >
              <Text style={styles.updateText}>Update</Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* Settings Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>⚙️ {t('profile.settings')}</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications" color={Colors.primary} size={20} />
              <Text style={styles.settingLabel}>{t('profile.pushNotifications')}</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              thumbColor={notifications ? Colors.primary : '#ccc'}
            />
          </View>

          <TouchableOpacity style={styles.settingRow} onPress={() => setLanguageModalVisible(true)}>
            <View style={styles.settingLeft}>
              <Ionicons name="language" color={Colors.secondary} size={20} />
              <Text style={styles.settingLabel}>{t('profile.language')}</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>{currentLanguageLabel}</Text>
              <Ionicons name="chevron-forward" color="#ccc" size={20} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow} onPress={() => router.push('/helpAndSupport')}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle" color={Colors.sky} size={20} />
              <Text style={styles.settingLabel}>{t('profile.helpSupport')}</Text>
            </View>
            <Ionicons name="chevron-forward" color="#ccc" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="document-text" color={Colors.earth} size={20} />
              <Text style={styles.settingLabel}>{t('profile.termsPrivacy')}</Text>
            </View>
            <Ionicons name="chevron-forward" color="#ccc" size={20} />
          </TouchableOpacity>
        </View>

        <Modal
          visible={languageModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setLanguageModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setLanguageModalVisible(false)}
          />
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{t('common.selectLanguage')}</Text>
              {languages.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={styles.languageOption}
                  onPress={() => {
                    setLanguage(lang.code);
                    setLanguageModalVisible(false);
                    showToast(`${t('common.languageChanged')} ${lang.label}`, 'success');
                  }}
                >
                  <Text style={styles.languageLabel}>{lang.label}</Text>
                  {language === lang.code && (
                    <Ionicons name="checkmark" size={18} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Modal>

        {/* Statistics Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>📈 {t('profile.yourStatistics')}</Text>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>95%</Text>
              <Text style={styles.statLabel}>{t('profile.soilHealth')}</Text>
            </View>
            <View style={[styles.statItem, { borderLeftWidth: 1, borderLeftColor: '#e0e0e0' }]}>
              <Text style={styles.statValue}>12.5k</Text>
              <Text style={styles.statLabel}>{t('profile.harvestYield')}</Text>
            </View>
            <View style={[styles.statItem, { borderLeftWidth: 1, borderLeftColor: '#e0e0e0' }]}>
              <Text style={styles.statValue}>18</Text>
              <Text style={styles.statLabel}>{t('profile.bestPractices')}</Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" color="#fff" size={20} />
          <Text style={styles.logoutButtonText}>{t('profile.logout')}</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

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
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  profileImageContainer: {
    marginBottom: 12,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 70,
    padding: 8,
    borderWidth: 2,
    borderColor: '#fff',
  },

  headerBackground: {
    width: '100%',
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 16,
    overflow: 'hidden',
  },

  farmerName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },

  farmerDetails: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
  },

  editButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },

  editButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },

  // Card Container
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
  },

  // Detail Row
  // detailRow: {
  //   flexDirection: 'row',
  //   alignItems: 'flex-start',
  //   marginBottom: 14,
  //   paddingBottom: 12,
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#f0f0f0',
  // },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  detailContent: {
    flex: 1,
  },

  detailLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },

  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },

  // Settings
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  settingLabel: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
    marginLeft: 12,
  },

  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  settingValue: {
    fontSize: 13,
    color: '#888',
    marginRight: 8,
  },

  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },

  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 11,
    color: '#888',
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalContainer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    borderRadius: 20,
    overflow: 'hidden',
  },

  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
  },

  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  languageLabel: {
    fontSize: 16,
    color: '#333',
  },

  // Logout Button
  logoutButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },

  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },


  detailLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },

  updateButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: Colors.primary + '15',
    borderRadius: 8,
  },

  updateText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  editModalCard: {
    backgroundColor: '#f8fdf8',
    margin: 20,
    borderRadius: 18,
    padding: 20,
    borderTopWidth: 5,
    borderTopColor: Colors.primary,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: 10,
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 20,
    fontSize: 15,
  },

  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cancelBtn: {
    flex: 1,
    marginRight: 10,
    padding: 12,
    backgroundColor: '#eee',
    borderRadius: 10,
    alignItems: 'center',
  },

  saveBtn: {
    flex: 1,
    marginLeft: 10,
    padding: 12,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    alignItems: 'center',
  },

  cancelText: {
    color: '#333',
    fontWeight: '600',
  },

  saveText: {
    color: '#fff',
    fontWeight: '700',
  },
});
