import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useAlertModal } from '@/components/ui/AlertModalProvider';
interface Crop {
  id: number;
  name: string;
  emoji: string;
  description?: string;
}

interface AddCropProps {
  availableCrops: Crop[];
  onSave: (cropData: any) => void;
  onCancel: () => void;
}

const AddCrop: React.FC<AddCropProps> = ({ availableCrops, onSave, onCancel }) => {
  const { showAlert } = useAlertModal();
  const [formData, setFormData] = useState({
    selectedCrop: null as Crop | null,
    area: '',
    plantedDate: '',
    landLocation: '',
    soilType: '',
    irrigationType: '',
    expectedYield: '',
    notes: '',
  });

  const updateFormData = (key: string, value: string | Crop | null) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const validateForm = () => {
    const { selectedCrop, area, plantedDate, landLocation, soilType } = formData;

    if (!selectedCrop) {
      showAlert('Validation Error', 'Please select a crop type.', 'error');
      return false;
    }

    if (!area || isNaN(parseFloat(area)) || parseFloat(area) <= 0) {
      showAlert('Validation Error', 'Please enter a valid area in acres.', 'error');
      return false;
    }

    if (!plantedDate || !/^\d{4}-\d{2}-\d{2}$/.test(plantedDate)) {
      showAlert('Validation Error', 'Please enter a valid planted date in YYYY-MM-DD format.', 'error');
      return false;
    }

    if (!landLocation.trim()) {
      showAlert('Validation Error', 'Please enter the land location.', 'error');
      return false;
    }

    if (!soilType.trim()) {
      showAlert('Validation Error', 'Please enter the soil type.', 'error');
      return false;
    }

    return true;
  };

  const handleSave = () => {
    if (validateForm()) {
      const cropData = {
        crop: formData.selectedCrop,
        area: formData.area,
        plantedDate: formData.plantedDate,
        landLocation: formData.landLocation,
        soilType: formData.soilType,
        irrigationType: formData.irrigationType,
        expectedYield: formData.expectedYield,
        notes: formData.notes,
      };
      onSave(cropData);
    }
  };

  const renderSection = (title: string, icon: string, children: React.ReactNode) => (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        <Ionicons name={icon as any} size={24} color={Colors.primary} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.sectionContent}>
        {children}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Crop Selection Section */}
        {renderSection('Crop Selection', 'leaf', (
          <>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cropSelector}
            >
              {availableCrops.map((crop) => (
                <TouchableOpacity
                  key={crop.id}
                  style={[
                    styles.cropOption,
                    formData.selectedCrop?.id === crop.id && styles.cropOptionSelected,
                  ]}
                  onPress={() => updateFormData('selectedCrop', crop)}
                >
                  <Text style={styles.cropOptionEmoji}>{crop.emoji}</Text>
                  <Text style={styles.cropOptionName}>
                    {crop.name.replace(crop.emoji, '').trim()}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {formData.selectedCrop && (
              <Text style={styles.selectedCropText}>
                Selected: {formData.selectedCrop.name}
              </Text>
            )}
          </>
        ))}

        {/* Land Details Section */}
        {renderSection('Land Details', 'location', (
          <>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Village, District"
              value={formData.landLocation}
              onChangeText={(value) => updateFormData('landLocation', value)}
            />
            <Text style={styles.label}>Soil Type</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Clay, Sandy, Loam"
              value={formData.soilType}
              onChangeText={(value) => updateFormData('soilType', value)}
            />
            <Text style={styles.label}>Irrigation Type</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Canal, Well, Rainfed"
              value={formData.irrigationType}
              onChangeText={(value) => updateFormData('irrigationType', value)}
            />
          </>
        ))}

        {/* Planting Details Section */}
        {renderSection('Planting Details', 'calendar', (
          <>
            <Text style={styles.label}>Area (in acres)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 2.5"
              value={formData.area}
              onChangeText={(value) => updateFormData('area', value)}
              keyboardType="decimal-pad"
            />
            <Text style={styles.label}>Planted Date</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              value={formData.plantedDate}
              onChangeText={(value) => updateFormData('plantedDate', value)}
            />
          </>
        ))}

        {/* Additional Information Section */}
        {renderSection('Additional Information', 'information-circle', (
          <>
            <Text style={styles.label}>Expected Yield (optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 500 kg"
              value={formData.expectedYield}
              onChangeText={(value) => updateFormData('expectedYield', value)}
            />
            <Text style={styles.label}>Notes (optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Any additional notes..."
              value={formData.notes}
              onChangeText={(value) => updateFormData('notes', value)}
              multiline
              numberOfLines={3}
            />
          </>
        ))}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Crop</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddCrop;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },
  scrollContent: {
    padding: 16,
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginLeft: 8,
  },
  sectionContent: {
    // Additional styling if needed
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
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});