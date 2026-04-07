import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import BackCTA from '@/components/ui/BackCTA';

const AllCropsScreen = () => {
  const router = useRouter();
  const [crops, setCrops] = useState([
    { id: 1, name: '🌾 Wheat', status: 'Healthy', daysToHarvest: 25, area: '5 acres', lastWatered: '2 days ago' },
    { id: 2, name: '🌽 Maize', status: 'Needs Water', daysToHarvest: 35, area: '4 acres', lastWatered: '5 days ago' },
    { id: 3, name: '🧵 Cotton', status: 'Pest Alert', daysToHarvest: 45, area: '3 acres', lastWatered: '1 day ago' },
    { id: 4, name: '🌾 Rice', status: 'Healthy', daysToHarvest: 20, area: '2 acres', lastWatered: '3 days ago' },
    { id: 5, name: '🍬 Sugarcane', status: 'Healthy', daysToHarvest: 60, area: '3 acres', lastWatered: '4 days ago' },
    { id: 6, name: '🌼 Mustard', status: 'Needs Fertilizer', daysToHarvest: 15, area: '1.5 acres', lastWatered: '6 days ago' },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Healthy':
        return Colors.primary;
      case 'Needs Water':
      case 'Needs Fertilizer':
        return Colors.earth;
      case 'Pest Alert':
        return Colors.accent;
      default:
        return Colors.secondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Healthy':
        return 'checkmark-circle';
      case 'Needs Water':
        return 'water-outline';
      case 'Needs Fertilizer':
        return 'leaf';
      case 'Pest Alert':
        return 'alert-circle';
      default:
        return 'information-circle';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <BackCTA label="← Back" />
        <Text style={styles.headerTitle}>All Crops</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* Crops List */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{crops.length}</Text>
            <Text style={styles.statLabel}>Total Crops</Text>
          </View>
          <View style={[styles.statItem, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#e0e0e0' }]}>
            <Text style={styles.statNumber}>{crops.filter(c => c.status === 'Healthy').length}</Text>
            <Text style={styles.statLabel}>Healthy</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{crops.filter(c => c.status !== 'Healthy').length}</Text>
            <Text style={styles.statLabel}>Needs Care</Text>
          </View>
        </View>

        {crops.map((crop) => (
          <TouchableOpacity
            key={crop.id}
            style={[styles.cropCard, { borderLeftColor: getStatusColor(crop.status) }]}
          >
            <View style={styles.cropHeader}>
              <View style={styles.cropTitleSection}>
                <Text style={styles.cropName}>{crop.name}</Text>
                <View style={styles.statusBadge}>
                  <Ionicons 
                    name={getStatusIcon(crop.status) as any} 
                    size={14} 
                    color={getStatusColor(crop.status)} 
                  />
                  <Text style={[styles.statusText, { color: getStatusColor(crop.status) }]}>
                    {crop.status}
                  </Text>
                </View>
              </View>
              <View style={styles.harvestBadge}>
                <Text style={styles.harvestText}>{crop.daysToHarvest}d</Text>
              </View>
            </View>

            <View style={styles.cropDetails}>
              <View style={styles.detailItem}>
                <Ionicons name="expand" size={16} color={Colors.secondary} />
                <Text style={styles.detailLabel}>Area: {crop.area}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="water" size={16} color={Colors.sky} />
                <Text style={styles.detailLabel}>Last Watered: {crop.lastWatered}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>View Details</Text>
              <Ionicons name="arrow-forward" size={14} color="#fff" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        <View style={styles.footerSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AllCropsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },

  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  statItem: {
    alignItems: 'center',
    flex: 1,
  },

  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
  },

  cropCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  cropTitleSection: {
    flex: 1,
  },

  cropName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 6,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },

  harvestBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
  },

  harvestText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  cropDetails: {
    backgroundColor: '#fafafa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  detailItem$last: {
    marginBottom: 0,
  },

  detailLabel: {
    fontSize: 12,
    color: '#555',
    marginLeft: 8,
    fontWeight: '500',
  },

  actionButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginRight: 6,
  },

  footerSpace: {
    height: 20,
  },
});
