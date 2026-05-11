import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/ToastProvider';
import PageHeader from '@/components/ui/PageHeader';

const { width } = Dimensions.get('window');

// Validation functions
const validateRequired = (value: string) => {
  return value && value?.trim().length > 0;
};

const validatePhone = (phone: string) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

const validateLandSize = (size: string) => {
  const num = parseFloat(size);
  return !isNaN(num) && num > 0 && num <= 1000;
};

const validateEmail = (email: string) => {
  if (!email) return true; // Optional field
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const EditProfilePage = () => {
  const router = useRouter();
  const { t } = useLocalization();
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();

  // Form state
  const [formData, setFormData] = useState<any>({
    // Personal Details
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    village: user?.village || '',
    district: user?.district || '',
    state: user?.state || '',
    pincode: user?.pincode || '',

    // Farming Details
    landSize: user?.landSize || '',
    landUnit: user?.landUnit || 'acres',
    farmingType: user?.farmingType || 'traditional',
    irrigationType: user?.irrigationType || 'rainfed',
    soilType: user?.soilType || 'black',
    experience: user?.experience || '',

    // Crops Details
    mainCrops: user?.mainCrops || [],
    secondaryCrops: user?.secondaryCrops || [],
    cropRotation: user?.cropRotation || false,
    organicFarming: user?.organicFarming || false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [cropModalVisible, setCropModalVisible] = useState(false);
  const [selectedCropType, setSelectedCropType] = useState<'main' | 'secondary'>('main');

  // Available options
  const landUnits = [
    { value: 'acres', label: t('editProfile.units.acres') },
    { value: 'hectares', label: t('editProfile.units.hectares') },
    { value: 'bigha', label: t('editProfile.units.bigha') },
  ];

  const farmingTypes = [
    { value: 'traditional', label: t('editProfile.farmingTypes.traditional') },
    { value: 'modern', label: t('editProfile.farmingTypes.modern') },
    { value: 'organic', label: t('editProfile.farmingTypes.organic') },
    { value: 'mixed', label: t('editProfile.farmingTypes.mixed') },
  ];

  const irrigationTypes = [
    { value: 'rainfed', label: t('editProfile.irrigationTypes.rainfed') },
    { value: 'canal', label: t('editProfile.irrigationTypes.canal') },
    { value: 'borewell', label: t('editProfile.irrigationTypes.borewell') },
    { value: 'drip', label: t('editProfile.irrigationTypes.drip') },
    { value: 'sprinkler', label: t('editProfile.irrigationTypes.sprinkler') },
  ];

  const soilTypes = [
    { value: 'black', label: t('editProfile.soilTypes.black') },
    { value: 'red', label: t('editProfile.soilTypes.red') },
    { value: 'alluvial', label: t('editProfile.soilTypes.alluvial') },
    { value: 'laterite', label: t('editProfile.soilTypes.laterite') },
    { value: 'sandy', label: t('editProfile.soilTypes.sandy') },
  ];

  const availableCrops = [
    { id: 'wheat', name: t('editProfile.crops.wheat'), emoji: '🌾' },
    { id: 'rice', name: t('editProfile.crops.rice'), emoji: '🌾' },
    { id: 'maize', name: t('editProfile.crops.maize'), emoji: '🌽' },
    { id: 'cotton', name: t('editProfile.crops.cotton'), emoji: '🧵' },
    { id: 'sugarcane', name: t('editProfile.crops.sugarcane'), emoji: '🎋' },
    { id: 'potato', name: t('editProfile.crops.potato'), emoji: '🥔' },
    { id: 'tomato', name: t('editProfile.crops.tomato'), emoji: '🍅' },
    { id: 'onion', name: t('editProfile.crops.onion'), emoji: '🧅' },
    { id: 'mustard', name: t('editProfile.crops.mustard'), emoji: '🌱' },
    { id: 'soybean', name: t('editProfile.crops.soybean'), emoji: '🫘' },
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Mandatory fields validation
    if (!validateRequired(formData.name)) {
      newErrors.name = t('editProfile.validation.nameRequired');
    }

    if (!validateRequired(formData.phone)) {
      newErrors.phone = t('editProfile.validation.phoneRequired');
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = t('editProfile.validation.phoneInvalid');
    }

    if (!validateRequired(formData.village)) {
      newErrors.village = t('editProfile.validation.villageRequired');
    }

    if (!validateRequired(formData.landSize)) {
      newErrors.landSize = t('editProfile.validation.landSizeRequired');
    } else if (!validateLandSize(formData.landSize)) {
      newErrors.landSize = t('editProfile.validation.landSizeInvalid');
    }

    if (!validateRequired(formData.experience)) {
      newErrors.experience = t('editProfile.validation.experienceRequired');
    }

    if (formData.mainCrops.length === 0) {
      newErrors.mainCrops = t('editProfile.validation.mainCropsRequired');
    }

    // Optional fields validation
    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = t('editProfile.validation.emailInvalid');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      showToast(t('editProfile.validation.checkErrors'), 'error');
      return;
    }

    setLoading(true);
    try {
      await updateUser(formData);
      showToast(t('editProfile.success.saved'), 'success');
      router.back();
    } catch (error) {
      showToast(t('editProfile.error.saveFailed'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const addCrop = (cropId: string) => {
    const crop = availableCrops.find(c => c.id === cropId);
    if (!crop) return;

    const cropData = { id: crop.id, name: crop.name, emoji: crop.emoji };

    if (selectedCropType === 'main') {
      if (!formData.mainCrops.find((c: any) => c.id === cropId)) {
        updateFormData('mainCrops', [...formData.mainCrops, cropData]);
      }
    } else {
      if (!formData.secondaryCrops.find((c: any) => c.id === cropId)) {
        updateFormData('secondaryCrops', [...formData.secondaryCrops, cropData]);
      }
    }
  };

  const removeCrop = (cropId: string, type: 'main' | 'secondary') => {
    if (type === 'main') {
      updateFormData('mainCrops', formData.mainCrops.filter((c: any) => c.id !== cropId));
    } else {
      updateFormData('secondaryCrops', formData.secondaryCrops.filter((c: any) => c.id !== cropId));
    }
  };

  const renderInput = (
    field: string,
    label: string,
    placeholder: string,
    icon: string,
    keyboardType: 'default' | 'numeric' | 'email-address' = 'default',
    required = false,
    multiline = false
  ) => (
    <View style={styles.inputContainer}>
      <View style={styles.inputHeader}>
        <View style={styles.inputLabelContainer}>
          <Ionicons name={icon as any} size={20} color={Colors.primary} />
          <Text style={styles.inputLabel}>{label}</Text>
          {required && <Text style={styles.requiredStar}>*</Text>}
        </View>
        {errors[field] && (
          <Text style={styles.errorText}>{errors[field]}</Text>
        )}
      </View>
      <TextInput
        style={[styles.input, multiline && styles.multilineInput, errors[field] && styles.inputError]}
        value={formData[field as keyof typeof formData] as string}
        onChangeText={(value) => updateFormData(field, value)}
        placeholder={placeholder}
        placeholderTextColor="#999"
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
    </View>
  );

  const renderSelect = (
    field: string,
    label: string,
    options: Array<{value: string, label: string}>,
    icon: string,
    required = false
  ) => (
    <View style={styles.inputContainer}>
      <View style={styles.inputHeader}>
        <View style={styles.inputLabelContainer}>
          <Ionicons name={icon as any} size={20} color={Colors.primary} />
          <Text style={styles.inputLabel}>{label}</Text>
          {required && <Text style={styles.requiredStar}>*</Text>}
        </View>
      </View>
      <View style={styles.selectContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.selectOption,
              formData[field as keyof typeof formData] === option.value && styles.selectOptionSelected
            ]}
            onPress={() => updateFormData(field, option.value)}
          >
            <Text style={[
              styles.selectOptionText,
              formData[field as keyof typeof formData] === option.value && styles.selectOptionTextSelected
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderCropSection = (type: 'main' | 'secondary', title: string, required = false) => {
    const crops = type === 'main' ? formData.mainCrops : formData.secondaryCrops;
    const error = errors[type === 'main' ? 'mainCrops' : 'secondaryCrops'];

    return (
      <View style={styles.inputContainer}>
        <View style={styles.inputHeader}>
          <View style={styles.inputLabelContainer}>
            <Ionicons name="leaf" size={20} color={Colors.primary} />
            <Text style={styles.inputLabel}>{title}</Text>
            {required && <Text style={styles.requiredStar}>*</Text>}
          </View>
          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>

        <View style={styles.cropsContainer}>
          {crops.map((crop: any) => (
            <View key={crop.id} style={styles.cropTag}>
              <Text style={styles.cropTagText}>{crop.emoji} {crop.name}</Text>
              <TouchableOpacity
                onPress={() => removeCrop(crop.id, type)}
                style={styles.cropRemoveBtn}
              >
                <Ionicons name="close" size={16} color="#666" />
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity
            style={styles.addCropBtn}
            onPress={() => {
              setSelectedCropType(type);
              setCropModalVisible(true);
            }}
          >
            <Ionicons name="add" size={20} color={Colors.primary} />
            <Text style={styles.addCropText}>{t('editProfile.addCrop')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title={t('editProfile.title')} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Personal Details Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="person" size={24} color={Colors.primary} />
            <Text style={styles.sectionTitle}>{t('editProfile.sections.personal')}</Text>
          </View>

          {renderInput('name', t('editProfile.fields.name'), t('editProfile.placeholders.name'), 'person', 'default', true)}
          {renderInput('phone', t('editProfile.fields.phone'), t('editProfile.placeholders.phone'), 'call', 'numeric', true)}
          {renderInput('email', t('editProfile.fields.email'), t('editProfile.placeholders.email'), 'mail', 'email-address')}
          {renderInput('village', t('editProfile.fields.village'), t('editProfile.placeholders.village'), 'location', 'default', true)}
          {renderInput('district', t('editProfile.fields.district'), t('editProfile.placeholders.district'), 'map')}
          {renderInput('state', t('editProfile.fields.state'), t('editProfile.placeholders.state'), 'earth')}
          {renderInput('pincode', t('editProfile.fields.pincode'), t('editProfile.placeholders.pincode'), 'pin', 'numeric')}
        </View>

        {/* Farming Details Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="leaf" size={24} color={Colors.secondary} />
            <Text style={styles.sectionTitle}>{t('editProfile.sections.farming')}</Text>
          </View>

          <View style={styles.landSizeContainer}>
            {renderInput('landSize', t('editProfile.fields.landSize'), t('editProfile.placeholders.landSize'), 'map', 'numeric', true)}
            <View style={styles.unitSelector}>
              {landUnits.map((unit) => (
                <TouchableOpacity
                  key={unit.value}
                  style={[
                    styles.unitOption,
                    formData.landUnit === unit.value && styles.unitOptionSelected
                  ]}
                  onPress={() => updateFormData('landUnit', unit.value)}
                >
                  <Text style={[
                    styles.unitOptionText,
                    formData.landUnit === unit.value && styles.unitOptionTextSelected
                  ]}>
                    {unit.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {renderSelect('farmingType', t('editProfile.fields.farmingType'), farmingTypes, 'settings')}
          {renderSelect('irrigationType', t('editProfile.fields.irrigationType'), irrigationTypes, 'water')}
          {renderSelect('soilType', t('editProfile.fields.soilType'), soilTypes, 'earth')}
          {renderInput('experience', t('editProfile.fields.experience'), t('editProfile.placeholders.experience'), 'briefcase', 'default', true)}
        </View>

        {/* Crops Details Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="flower" size={24} color={Colors.earth} />
            <Text style={styles.sectionTitle}>{t('editProfile.sections.crops')}</Text>
          </View>

          {renderCropSection('main', t('editProfile.fields.mainCrops'), true)}
          {renderCropSection('secondary', t('editProfile.fields.secondaryCrops'))}

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => updateFormData('cropRotation', !formData.cropRotation)}
            >
              {formData.cropRotation && <Ionicons name="checkmark" size={16} color={Colors.primary} />}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>{t('editProfile.fields.cropRotation')}</Text>
          </View>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => updateFormData('organicFarming', !formData.organicFarming)}
            >
              {formData.organicFarming && <Ionicons name="checkmark" size={16} color={Colors.primary} />}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>{t('editProfile.fields.organicFarming')}</Text>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          <Ionicons name="save" size={20} color="#fff" />
          <Text style={styles.saveButtonText}>
            {loading ? t('editProfile.saving') : t('editProfile.save')}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Crop Selection Modal */}
      <Modal
        visible={cropModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCropModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.cropModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedCropType === 'main' ? t('editProfile.selectMainCrop') : t('editProfile.selectSecondaryCrop')}
              </Text>
              <TouchableOpacity onPress={() => setCropModalVisible(false)}>
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={availableCrops}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const isSelected = selectedCropType === 'main'
                  ? formData.mainCrops.some((c: any) => c.id === item.id)
                  : formData.secondaryCrops.some((c: any) => c.id === item.id);

                return (
                  <TouchableOpacity
                    style={[styles.cropOption, isSelected && styles.cropOptionSelected]}
                    onPress={() => {
                      addCrop(item.id);
                      setCropModalVisible(false);
                    }}
                  >
                    <Text style={styles.cropOptionEmoji}>{item.emoji}</Text>
                    <Text style={[styles.cropOptionText, isSelected && styles.cropOptionTextSelected]}>
                      {item.name}
                    </Text>
                    {isSelected && (
                      <Ionicons name="checkmark" size={20} color={Colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
              style={styles.cropList}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default EditProfilePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: 12,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginLeft: 8,
  },
  requiredStar: {
    color: '#ff4444',
    fontSize: 16,
    marginLeft: 4,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    fontSize: 16,
  },
  inputError: {
    borderColor: '#ff4444',
    backgroundColor: '#fff5f5',
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  selectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectOption: {
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  selectOptionSelected: {
    backgroundColor: Colors.primary + '15',
    borderColor: Colors.primary,
  },
  selectOptionText: {
    fontSize: 14,
    color: '#666',
  },
  selectOptionTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
  landSizeContainer: {
    marginBottom: 16,
  },
  unitSelector: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  unitOption: {
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  unitOptionSelected: {
    backgroundColor: Colors.primary + '15',
    borderColor: Colors.primary,
  },
  unitOptionText: {
    fontSize: 12,
    color: '#666',
  },
  unitOptionTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
  cropsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cropTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '15',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  cropTagText: {
    fontSize: 14,
    color: Colors.primary,
    marginRight: 8,
  },
  cropRemoveBtn: {
    padding: 2,
  },
  addCropBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderStyle: 'dashed',
  },
  addCropText: {
    fontSize: 14,
    color: Colors.primary,
    marginLeft: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxLabel: {
    fontSize: 14,
    color: Colors.primary,
    flex: 1,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  cropModal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
  },
  cropList: {
    padding: 20,
  },
  cropOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#f8f9fa',
  },
  cropOptionSelected: {
    backgroundColor: Colors.primary + '15',
  },
  cropOptionEmoji: {
    fontSize: 20,
    marginRight: 12,
  },
  cropOptionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  cropOptionTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
});