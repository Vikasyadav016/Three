import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useToast } from '@/components/ui/ToastProvider';

const ProfileScreen = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState(true);
  const [farmerData, setFarmerData] = useState({
    name: 'Rajesh Kumar',
    phone: '9876543210',
    village: 'Haryana',
    landSize: '15 Acres',
    crops: ['🌾 Wheat', '🌽 Maize', '🧵 Cotton'],
    experience: '12 Years',
  });

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel' },
      { text: 'Logout', onPress: () => {
        showToast('Logged out successfully!', 'success', () => {
          router.replace('/');
        });
      }},
    ]);
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing feature coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={styles.profileImageContainer}>
            <Ionicons name="person-circle" size={100} color={Colors.primary} />
          </View>
          <Text style={styles.farmerName}>{farmerData.name}</Text>
          <Text style={styles.farmerDetails}>{farmerData.village} • {farmerData.phone}</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Ionicons name="pencil" color="#fff" size={16} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Farm Details Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>🌾 Farm Details</Text>
          
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="map" color={Colors.primary} size={20} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Total Land Size</Text>
              <Text style={styles.detailValue}>{farmerData.landSize}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="leaf" color={Colors.secondary} size={20} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Main Crops</Text>
              <Text style={styles.detailValue}>{farmerData.crops.join(', ')}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="briefcase" color={Colors.earth} size={20} />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Experience</Text>
              <Text style={styles.detailValue}>{farmerData.experience}</Text>
            </View>
          </View>
        </View>

        {/* Settings Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>⚙️ Settings</Text>
          
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications" color={Colors.primary} size={20} />
              <Text style={styles.settingLabel}>Push Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              thumbColor={notifications ? Colors.primary : '#ccc'}
            />
          </View>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="language" color={Colors.secondary} size={20} />
              <Text style={styles.settingLabel}>Language</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>English</Text>
              <Ionicons name="chevron-forward" color="#ccc" size={20} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle" color={Colors.sky} size={20} />
              <Text style={styles.settingLabel}>Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" color="#ccc" size={20} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="document-text" color={Colors.earth} size={20} />
              <Text style={styles.settingLabel}>Terms & Privacy</Text>
            </View>
            <Ionicons name="chevron-forward" color="#ccc" size={20} />
          </TouchableOpacity>
        </View>

        {/* Statistics Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>📈 Your Statistics</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>95%</Text>
              <Text style={styles.statLabel}>Soil Health</Text>
            </View>
            <View style={[styles.statItem, { borderLeftWidth: 1, borderLeftColor: '#e0e0e0' }]}>
              <Text style={styles.statValue}>12.5k</Text>
              <Text style={styles.statLabel}>Harvest Yield</Text>
            </View>
            <View style={[styles.statItem, { borderLeftWidth: 1, borderLeftColor: '#e0e0e0' }]}>
              <Text style={styles.statValue}>18</Text>
              <Text style={styles.statLabel}>Best Practices</Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" color="#fff" size={20} />
          <Text style={styles.logoutButtonText}>Logout</Text>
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
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
});
