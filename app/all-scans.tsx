import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import BackCTA from '@/components/ui/BackCTA';
import Loader from '@/components/ui/Loader';
import NoDataFound from '@/components/ui/NoDataFound';
import { Colors } from '@/constants/colors';
import { apiGetScans } from '@/services/api';
import { useToast } from '@/components/ui/ToastProvider';

const AllScansScreen = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const [scans, setScans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadScans = async () => {
      try {
        setLoading(true);
        const { scans: backendScans } = await apiGetScans();
        setScans(backendScans);
      } catch (error: any) {
        showToast(error.message || 'Failed to load scans.', 'error');
      } finally {
        setLoading(false);
      }
    };
    loadScans();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <BackCTA title="All Scanned Crops" onPress={() => router.back()} />
        <Loader visible={true} text="Loading scans..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <BackCTA title="All Scanned Crops" onPress={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {scans.length === 0 ? (
            <NoDataFound
              title="No scanned crops found"
              subtitle="Scan a crop to keep your history updated."
              icon="scan-outline"
            />
          ) : (
            scans.map((scan) => (
              <View key={scan._id || scan.id} style={styles.scanCard}>
                <Image source={{ uri: scan.image || 'https://via.placeholder.com/150' }} style={styles.scanImage} />
                <View style={styles.scanDetails}>
                  <Text style={styles.cropName}>{scan.cropName}</Text>
                  <Text style={styles.date}>{new Date(scan.date).toLocaleDateString()}</Text>
                  <Text style={styles.status}>
                    {scan.analysisReport?.overallHealth || scan.status || 'Completed'}
                  </Text>
                  <Text style={styles.details}>{scan.details || scan.result || scan.analysisReport?.parameters?.map((p:any) => `${p.label}: ${p.value}`).join(', ') || 'No additional details.'}</Text>
                </View>
                <TouchableOpacity
                  style={styles.showButton}
                  onPress={() => router.push({ pathname: '/scan-detail', params: { id: scan._id || scan.id } })}
                >
                  <Text style={styles.showButtonText}>Show</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
      </ScrollView>
    </SafeAreaView>
  );
};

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
  scanCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  scanImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 14,
  },
  scanDetails: {
    flex: 1,
  },
  cropName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  status: {
    fontSize: 12,
    color: Colors.accent,
    marginBottom: 4,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#555',
  },
  showButton: {
  backgroundColor: Colors.primary,
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: 6,
  marginLeft: 10,
},

showButtonText: {
  color: '#fff',
  fontSize: 12,
  fontWeight: '600',
},
});

export default AllScansScreen;