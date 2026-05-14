import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import { apiGetCrops, apiCreateCrop, apiUpdateCrop, apiDeleteCrop } from '@/services/api';
import PageHeader from '@/components/ui/PageHeader';

interface Crop {
  _id?: string;
  name: string;
  status: string;
  daysToHarvest: number;
  area: string;
  lastWatered: string;
  note: string;
  additionalInfo?: any;
}

const AddCropsScreen = () => {
  const { t } = useLocalization();
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCrops();
  }, []);

  const loadCrops = async () => {
    setLoading(true);
    try {
      const response = await apiGetCrops();
      setCrops(response.crops || []);
    } catch (error) {
      console.error('Error loading crops:', error);
      Alert.alert('Error', 'Failed to load crops');
    } finally {
      setLoading(false);
    }
  };

  const addNewCrop = () => {
    const newCrop: Crop = {
      name: '',
      status: 'Healthy',
      daysToHarvest: 0,
      area: '',
      lastWatered: '',
      note: '',
    };
    setCrops([...crops, newCrop]);
  };

  const updateCrop = (index: number, field: keyof Crop, value: string | number) => {
    const updatedCrops = [...crops];
    updatedCrops[index] = { ...updatedCrops[index], [field]: value };
    setCrops(updatedCrops);
  };

  const removeCrop = (index: number) => {
    const cropToRemove = crops[index];
    if (cropToRemove._id) {
      // Existing crop, confirm deletion
      Alert.alert(
        t('manage.removeCrop'),
        t('manage.confirmRemoveCrop'),
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: async () => {
              try {
                await apiDeleteCrop(cropToRemove._id!);
                const updatedCrops = crops.filter((_, i) => i !== index);
                setCrops(updatedCrops);
                Alert.alert('Success', t('manage.cropRemoved'));
              } catch (error) {
                console.error('Error deleting crop:', error);
                Alert.alert('Error', 'Failed to remove crop');
              }
            },
          },
        ]
      );
    } else {
      // New crop, just remove from list
      const updatedCrops = crops.filter((_, i) => i !== index);
      setCrops(updatedCrops);
    }
  };

  const saveAllCrops = async () => {
    // Validate crops
    const invalidCrops = crops.filter(crop => !crop.name.trim());
    if (invalidCrops.length > 0) {
      Alert.alert(t('manage.validationError'), t('manage.enterCropNames'));
      return;
    }

    setSaving(true);
    try {
      const promises = crops.map(async (crop) => {
        const cropData = {
          name: crop.name,
          status: crop.status,
          daysToHarvest: crop.daysToHarvest,
          area: crop.area,
          lastWatered: crop.lastWatered,
          note: crop.note,
          additionalInfo: crop.additionalInfo || {},
        };

        if (crop._id) {
          // Update existing crop
          return apiUpdateCrop(crop._id, cropData);
        } else {
          // Create new crop
          return apiCreateCrop(cropData);
        }
      });

      await Promise.all(promises);
      Alert.alert('Success', t('manage.cropsSaved'));
      loadCrops(); // Reload to get updated data
    } catch (error) {
      console.error('Error saving crops:', error);
      Alert.alert('Error', 'Failed to save crops');
    } finally {
      setSaving(false);
    }
  };

  const renderCropForm = (crop: Crop, index: number) => (
    <View key={index} style={styles.cropCard}>
      <View style={styles.cropHeader}>
        <Text style={styles.cropTitle}>Crop {index + 1}</Text>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeCrop(index)}
        >
          <Ionicons name="trash-outline" size={20} color="#ff4444" />
        </TouchableOpacity>
      </View>

      <View style={styles.formRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('manage.cropName')} *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Wheat, Rice, Cotton"
            value={crop.name}
            onChangeText={(value) => updateCrop(index, 'name', value)}
          />
        </View>
      </View>

      <View style={styles.formRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('manage.area')}</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 5 acres"
            value={crop.area}
            onChangeText={(value) => updateCrop(index, 'area', value)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('manage.daysToHarvest')}</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 90"
            value={crop.daysToHarvest.toString()}
            onChangeText={(value) => updateCrop(index, 'daysToHarvest', parseInt(value) || 0)}
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.formRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('manage.status')}</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Healthy, Needs Water"
            value={crop.status}
            onChangeText={(value) => updateCrop(index, 'status', value)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('manage.lastWatered')}</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={crop.lastWatered}
            onChangeText={(value) => updateCrop(index, 'lastWatered', value)}
          />
        </View>
      </View>

      <View style={styles.formRow}>
        <View style={[styles.inputGroup, { flex: 1 }]}>
          <Text style={styles.label}>{t('manage.notes')}</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Additional notes..."
            value={crop.note}
            onChangeText={(value) => updateCrop(index, 'note', value)}
            multiline
            numberOfLines={2}
          />
        </View>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <PageHeader title="Add Crops" backRoute="/(tabs)/manage" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>{t('manage.loadingCrops')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title="Add Crops" backRoute="/(tabs)/manage" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🌾 {t('manage.manageYourCrops')}</Text>
          <Text style={styles.headerSubtitle}>{t('manage.addUpdateRemoveCrops')}</Text>
        </View>

        {crops.map((crop, index) => renderCropForm(crop, index))}

        <TouchableOpacity style={styles.addButton} onPress={addNewCrop}>
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.addButtonText}>{t('manage.addAnotherCrop')}</Text>
        </TouchableOpacity>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.saveButton, saving && styles.disabledButton]}
            onPress={saveAllCrops}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <>
                <Ionicons name="save" size={20} color="#fff" />
                <Text style={styles.saveButtonText}>{t('manage.saveAllCrops')}</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footerSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddCropsScreen;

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
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.primary,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  cropCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cropTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  removeButton: {
    padding: 8,
  },
  formRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  inputGroup: {
    flex: 1,
    marginRight: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 60,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  actionButtons: {
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footerSpace: {
    height: 20,
  },
});