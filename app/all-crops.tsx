import React, { useState, useEffect } from 'react';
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
import PageHeader from '@/components/ui/PageHeader';
import DetailModal from '@/components/ui/DetailModal';
import Loader from '@/components/ui/Loader';
import NoDataFound from '@/components/ui/NoDataFound';
import { apiGetCrops } from '@/services/api';
import { useToast } from '@/components/ui/ToastProvider';

const AllCropsScreen = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const [crops, setCrops] = useState<any[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<any | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCrops = async () => {
      try {
        setLoading(true);
        const { crops: backendCrops } = await apiGetCrops();
        setCrops(
          backendCrops.map((crop: any) => ({
            ...crop,
            name: crop.name,
          }))
        );
      } catch (error: any) {
        showToast(error.message || 'Failed to load crops.', 'error');
      } finally {
        setLoading(false);
      }
    };
    loadCrops();
  }, []);

  const openCropModal = (crop: any) => {
    setSelectedCrop(crop);
    setModalVisible(true);
  };

  const closeCropModal = () => {
    setModalVisible(false);
  };

  const getCropRecommendation = (status: string) => {
    switch (status) {
      case 'Healthy':
        return 'Keep monitoring growth and water lightly as needed. Check soil health weekly.';
      case 'Needs Water':
        return 'Irrigate this crop today and inspect the soil moisture for the next 2 days.';
      case 'Needs Fertilizer':
        return 'Apply organic fertilizer soon to support strong tillering and healthy yield.';
      case 'Pest Alert':
        return 'Inspect leaves closely and apply a safe pesticide or biocontrol immediately.';
      default:
        return 'Review the crop status regularly to keep it in good condition.';
    }
  };

  const getCropDetails = (crop: any) => [
    { label: 'Crop Name', value: crop.name, icon: 'leaf' },
    { label: 'Status', value: crop.status, icon: 'information-circle' },
    { label: 'Area', value: crop.area, icon: 'resize' },
    { label: 'Days to Harvest', value: `${crop.daysToHarvest} days`, icon: 'calendar' },
    { label: 'Last Watered', value: crop.lastWatered, icon: 'water' },
    { label: 'Recommended Action', value: getCropRecommendation(crop.status), icon: 'checkbox' },
  ];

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

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <PageHeader title="All Crops" backRoute="/(tabs)/home" />
        <Loader visible={true} text="Loading crops..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title="All Crops" backRoute="/(tabs)/home" />
      {/* Crops List */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {crops.length === 0 ? (
            <NoDataFound
              title="No crops found"
              subtitle="Add your first crop to start tracking your fields."
              icon="leaf-outline"
            />
          ) : (
            <>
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
          <View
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
                <Ionicons name="resize" size={16} color={Colors.secondary} />
                <Text style={styles.detailLabel}>Area: {crop.area}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="water" size={16} color={Colors.sky} />
                <Text style={styles.detailLabel}>Last Watered: {crop.lastWatered}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.actionButton} onPress={() => openCropModal(crop)}>
              <Text style={styles.actionButtonText}>View Details</Text>
              <Ionicons name="arrow-forward" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
        ))}

        {selectedCrop ? (
          <DetailModal
            visible={modalVisible}
            onClose={closeCropModal}
            title={`${selectedCrop.name} Details`}
            subtitle={`Status: ${selectedCrop.status}`}
            details={getCropDetails(selectedCrop)}
            footerText={getCropRecommendation(selectedCrop.status)}
          />
        ) : null}

        <View style={styles.footerSpace} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AllCropsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
    paddingHorizontal: 0,
  },
  scrollContent: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
    fontSize: 14,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 20,
    marginHorizontal: 16,
    marginTop: 16,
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
    marginHorizontal: 16,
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
