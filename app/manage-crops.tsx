import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import BackCTA from '@/components/ui/BackCTA';

const ManageCropsScreen = () => {
  const router = useRouter();

  // Available crops for farmers to choose from
  const availableCrops = [
    { id: 1, name: '🌾 Wheat', emoji: '🌾', description: 'Winter crop, good for flour' },
    { id: 2, name: '🌽 Maize', emoji: '🌽', description: 'Summer crop, animal feed' },
    { id: 3, name: '🧵 Cotton', emoji: '🧵', description: 'Fiber crop, textile use' },
    { id: 4, name: '🌾 Rice', emoji: '🌾', description: 'Water crop, staple food' },
    { id: 5, name: '🍬 Sugarcane', emoji: '🍬', description: 'Sugar crop, sweet production' },
    { id: 6, name: '🌼 Mustard', emoji: '🌼', description: 'Oil crop, cooking oil' },
    { id: 7, name: '🥔 Potato', emoji: '🥔', description: 'Root crop, vegetable' },
    { id: 8, name: '🍅 Tomato', emoji: '🍅', description: 'Fruit vegetable, cooking' },
    { id: 9, name: '🥕 Carrot', emoji: '🥕', description: 'Root vegetable, healthy' },
    { id: 10, name: '🥬 Cabbage', emoji: '🥬', description: 'Leaf vegetable, salad' },
  ];

  // Current main crops (this would come from state management in real app)
  const [mainCrops, setMainCrops] = useState([
    { id: 1, name: '🌾 Wheat', emoji: '🌾', area: '5 acres', plantedDate: '2024-01-15' },
    { id: 2, name: '🌽 Maize', emoji: '🌽', area: '4 acres', plantedDate: '2024-02-01' },
    { id: 3, name: '🧵 Cotton', emoji: '🧵', area: '3 acres', plantedDate: '2024-01-20' },
    { id: 4, name: '🌾 Rice', emoji: '🌾', area: '2 acres', plantedDate: '2024-03-01' },
    { id: 5, name: '🍬 Sugarcane', emoji: '🍬', area: '3 acres', plantedDate: '2024-01-10' },
    { id: 6, name: '🌼 Mustard', emoji: '🌼', area: '1.5 acres', plantedDate: '2024-02-15' },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<any>(null);
  const [cropArea, setCropArea] = useState('');
  const [plantedDate, setPlantedDate] = useState('');

  const handleAddCrop = () => {
    if (!selectedCrop || !cropArea || !plantedDate) {
      Alert.alert('Missing Information', 'Please fill all fields to add the crop.');
      return;
    }

    const newCrop = {
      id: Date.now(), // Simple ID generation
      name: selectedCrop.name,
      emoji: selectedCrop.emoji,
      area: cropArea,
      plantedDate: plantedDate,
    };

    setMainCrops([...mainCrops, newCrop]);
    setSelectedCrop(null);
    setCropArea('');
    setPlantedDate('');
    setShowAddForm(false);

    Alert.alert('Success', `${selectedCrop.name} added to your main crops!`);
  };

  const handleRemoveCrop = (cropId: number) => {
    Alert.alert(
      'Remove Crop',
      'Are you sure you want to remove this crop from your main crops?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setMainCrops(mainCrops.filter(crop => crop.id !== cropId));
            Alert.alert('Removed', 'Crop removed from your main crops.');
          },
        },
      ]
    );
  };

  const getAvailableCrops = () => {
    return availableCrops.filter(availableCrop =>
      !mainCrops.some(mainCrop => mainCrop.name === availableCrop.name)
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackCTA label="← Back" route="/all-crops" />
        <Text style={styles.headerTitle}>Manage Crops</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Current Main Crops Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🌱 Your Main Crops</Text>
            <Text style={styles.sectionCount}>({mainCrops.length})</Text>
          </View>

          {mainCrops.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="leaf-outline" size={48} color="#ccc" />
              <Text style={styles.emptyText}>No crops added yet</Text>
              <Text style={styles.emptySubtext}>Add your first crop below</Text>
            </View>
          ) : (
            mainCrops.map((crop) => (
              <View key={crop.id} style={styles.cropCard}>
                <View style={styles.cropInfo}>
                  <Text style={styles.cropName}>{crop.name}</Text>
                  <Text style={styles.cropDetails}>
                    Area: {crop.area} • Planted: {crop.plantedDate}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleRemoveCrop(crop.id)}
                >
                  <Ionicons name="trash-outline" size={20} color="#ff4444" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        {/* Add New Crop Section */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddForm(!showAddForm)}
          >
            <View style={styles.addButtonContent}>
              <Ionicons name="add-circle" size={24} color="#fff" />
              <Text style={styles.addButtonText}>Add New Crop</Text>
            </View>
            <Ionicons
              name={showAddForm ? "chevron-up" : "chevron-down"}
              size={20}
              color="#fff"
            />
          </TouchableOpacity>

          {showAddForm && (
            <View style={styles.addForm}>
              {/* Crop Selection */}
              <Text style={styles.formLabel}>Select Crop Type</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.cropSelector}
              >
                {getAvailableCrops().map((crop) => (
                  <TouchableOpacity
                    key={crop.id}
                    style={[
                      styles.cropOption,
                      selectedCrop?.id === crop.id && styles.cropOptionSelected,
                    ]}
                    onPress={() => setSelectedCrop(crop)}
                  >
                    <Text style={styles.cropOptionEmoji}>{crop.emoji}</Text>
                    <Text style={styles.cropOptionName}>
                      {crop.name.replace(crop.emoji, '').trim()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {selectedCrop && (
                <Text style={styles.selectedCropText}>
                  Selected: {selectedCrop.name}
                </Text>
              )}

              {/* Area Input */}
              <Text style={styles.formLabel}>Area (in acres)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 2.5"
                value={cropArea}
                onChangeText={setCropArea}
                keyboardType="decimal-pad"
              />

              {/* Date Input */}
              <Text style={styles.formLabel}>Planted Date</Text>
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                value={plantedDate}
                onChangeText={setPlantedDate}
              />

              {/* Action Buttons */}
              <View style={styles.formButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setShowAddForm(false);
                    setSelectedCrop(null);
                    setCropArea('');
                    setPlantedDate('');
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleAddCrop}
                >
                  <Text style={styles.submitButtonText}>Add Crop</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        <View style={styles.footerSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ManageCropsScreen;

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
    paddingBottom: 20,
  },

  section: {
    marginBottom: 24,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  sectionCount: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },

  emptyText: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
    fontWeight: '500',
  },

  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },

  cropCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  cropInfo: {
    flex: 1,
  },

  cropName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },

  cropDetails: {
    fontSize: 12,
    color: '#666',
  },

  removeButton: {
    padding: 8,
  },

  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  addButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },

  addForm: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginTop: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
    marginTop: 12,
  },

  cropSelector: {
    paddingVertical: 8,
  },

  cropOption: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 12,
    marginRight: 8,
    alignItems: 'center',
    minWidth: 80,
  },

  cropOptionSelected: {
    backgroundColor: Colors.primary,
  },

  cropOptionEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },

  cropOptionName: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    color: '#333',
  },

  selectedCropText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
    marginTop: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },

  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 16,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },

  submitButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  footerSpace: {
    height: 20,
  },
});