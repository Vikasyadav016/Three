import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import BackCTA from '@/components/ui/BackCTA';
import { Colors } from '@/constants/colors';

const AllScansScreen = () => {
  const router = useRouter();

  // Mock data for scans - replace with actual data from API or storage
  const scans = [
    {
      id: 1,
      imageUri: 'https://via.placeholder.com/150', // Replace with actual scanned image URI
      cropName: 'Wheat',
      date: '2023-10-01',
      details: 'Healthy crop detected. No issues found.',
    },
    {
      id: 2,
      imageUri: 'https://via.placeholder.com/150',
      cropName: 'Maize',
      date: '2023-10-02',
      details: 'Needs water. Irrigation recommended.',
    },
    {
      id: 3,
      imageUri: 'https://via.placeholder.com/150',
      cropName: 'Cotton',
      date: '2023-10-03',
      details: 'Pest activity detected. Apply preventive measures.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <BackCTA title="All Scanned Crops" onPress={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {scans.map((scan) => (
          <View key={scan.id} style={styles.scanCard}>
            <Image source={{ uri: scan.imageUri }} style={styles.scanImage} />
            <View style={styles.scanDetails}>
              <Text style={styles.cropName}>{scan.cropName}</Text>
              <Text style={styles.date}>{scan.date}</Text>
              <Text style={styles.details}>{scan.details}</Text>
            </View>
            <TouchableOpacity
              style={styles.showButton}
              onPress={() => console.log('Show pressed for', scan.id)}
            >
              <Text style={styles.showButtonText}>Show</Text>
            </TouchableOpacity>
          </View>
        ))}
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