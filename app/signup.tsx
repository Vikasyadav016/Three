import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Animated,
  Pressable,
  Image,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import Loader from '@/components/ui/Loader';
import { useLocalization } from '@/localization/LocalizationProvider';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/ToastProvider';
import * as ImagePicker from 'expo-image-picker';

const SignupScreen = () => {
  const router = useRouter();
  const { t } = useLocalization();
  const { signup, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/(tabs)/home');
    }
  }, [isLoading, user, router]);
  const { showToast } = useToast();

  const [form, setForm] = useState<any>({
    name: '',
    phone: '',
    village: '',
    landSize: '',
    password: '',
  });

  const [errors, setErrors] = useState<any>({});
  const [selectedCrops, setSelectedCrops] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'options' | 'permission'>('options');
  const [permissionMessage, setPermissionMessage] = useState('');
  const [retryAction, setRetryAction] = useState<() => void>(() => { });
  const [imageUri, setImageUri] = useState<string | null>(null);

  // ✅ Animation
  const dropdownAnim = useRef(new Animated.Value(0)).current;

  const cropOptions = [
    '🌾 Wheat',
    '🌾 Rice',
    '🌽 Maize',
    '🍬 Sugarcane',
    '🧵 Cotton',
    '🌼 Mustard',
  ];

  const handleChange = (key: any, value: any) => {
    setForm({ ...form, [key]: value });
  };

  // ✅ Toggle dropdown with animation
  const toggleDropdown = () => {
    const toValue = showDropdown ? 0 : 1;

    Animated.timing(dropdownAnim, {
      toValue,
      duration: 250,
      useNativeDriver: false,
    }).start();

    setShowDropdown(!showDropdown);
  };

  // const toggleCrop = (crop: any) => {
  //   if (selectedCrops.includes(crop)) {
  //     setSelectedCrops(selectedCrops.filter(c => c !== crop));
  //   } else {
  //     setSelectedCrops([...selectedCrops, crop]);
  //   }
  // };

  const toggleCrop = (crop: any) => {
  let updatedCrops;

  if (selectedCrops.includes(crop)) {
    updatedCrops = selectedCrops.filter(c => c !== crop);
  } else {
    updatedCrops = [...selectedCrops, crop];
  }

  setSelectedCrops(updatedCrops);

  // 👇 Close dropdown after selection
  Animated.timing(dropdownAnim, {
    toValue: 0,
    duration: 250,
    useNativeDriver: false,
  }).start();

  setShowDropdown(false);
};

  const removeCrop = (crop: any) => {
    setSelectedCrops(selectedCrops.filter(c => c !== crop));
  };

  const closePopups = () => {
    setShowDropdown(false);
    setShowModal(false);
  };

  const pickImage = () => {
    setModalType('options');
    setShowModal(true);
    setShowDropdown(false);
  };

  const openCamera = async () => {
    setShowModal(false);
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      setPermissionMessage(t('auth.cameraPermissionRequired'));
      setModalType('permission');
      setRetryAction(() => openCamera);
      setShowModal(true);
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    setShowModal(false);
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      setPermissionMessage(t('auth.galleryPermissionRequired'));
      setModalType('permission');
      setRetryAction(() => openGallery);
      setShowModal(true);
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // ✅ Validation
  const validate = () => {
    let newErrors: any = {};

    if (!imageUri) newErrors.image = 'Please add a farmer image';
    if (!form.name) newErrors.name = 'Enter your name';
    if (!form.phone || form.phone.length !== 10)
      newErrors.phone = 'Enter valid phone number';
    if (!form.village) newErrors.village = 'Enter village';
    if (!form.landSize) newErrors.landSize = 'Enter land size';
    if (selectedCrops.length === 0)
      newErrors.crops = 'Select at least one crop';
    if (!form.password || form.password.length < 4)
      newErrors.password = 'Password must be 4+ characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;

    const finalData = {
      ...form,
      crops: selectedCrops,
    };
    console.log('Signup data:', finalData, 'Image URI:', imageUri);
    try {
      console.log('Calling signup API...');
      await signup(finalData, imageUri || undefined);
      console.log('Signup API success');
      showToast(t('auth.signupSuccess'), 'success');
      router.replace('/(tabs)/home');
    } catch (error: any) {
      console.log('Signup API error:', error);
      showToast(error.message || t('auth.signupFailed'), 'error');
    }
  };

  // ✅ Animate dropdown height
  const dropdownHeight = dropdownAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 180],
  });

  return (
    <SafeAreaView style={styles.container}>

      {/* 🔥 Sticky Header */}
      <View style={styles.titleCard}>
        <TouchableOpacity onPress={() => router.navigate('/')}>
          <Text style={styles.backButton}>← {t('common.cancel')}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.navigate('/login')}>
          <Text style={styles.loginButton}>{t('auth.login')}</Text>
        </TouchableOpacity>
      </View>

      {/* 🔥 Scrollable Form */}
      <View style={styles.scrollWrapper}>
        {(showDropdown || showModal) && (
          <Pressable style={styles.overlay} onPress={closePopups} />
        )}

        <ScrollView contentContainerStyle={styles.scrollContent}>

          <View style={[styles.card, showModal ? styles.cardWithZIndex : null]}>

            <Text style={styles.title}>🌾 {t('auth.farmerRegistration')}</Text>
            <Text style={styles.subtitle}>{t('auth.fillDetailsContinue')}</Text>

            {/* Farmer Image */}
            <Text style={styles.label}>📸 {t('auth.farmerImage')}</Text>
            <Pressable
              style={styles.imageContainer}
              onPress={pickImage}
              android_ripple={{ color: '#e0e0e0' }}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.image} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>{t('auth.tapToAddImage')}</Text>
                </View>
              )}
            </Pressable>
            {errors.image && <Text style={styles.error}>{errors.image}</Text>}

            {/* Modal for image options and permissions */}
            <Modal
              visible={showModal}
              transparent
              animationType="slide"
              onRequestClose={closePopups}
            >
              <Pressable style={styles.modalOverlay} onPress={closePopups}>
                <View style={styles.modalContent}>
                  {modalType === 'options' ? (
                    <>
                      <TouchableOpacity style={styles.modalButton} onPress={openCamera}>
                        <Text style={styles.modalButtonText}>{t('auth.camera')}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.modalButton} onPress={openGallery}>
                        <Text style={styles.modalButtonText}>{t('auth.gallery')}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.cancelButton} onPress={closePopups}>
                        <Text style={styles.cancelText}>{t('common.cancel')}</Text>
                      </TouchableOpacity>
                    </>
                  ) : (
                    <>
                      <Text style={styles.modalMessage}>{permissionMessage}</Text>
                      <TouchableOpacity style={styles.modalButton} onPress={() => { setShowModal(false); retryAction(); }}>
                        <Text style={styles.modalButtonText}>Retry</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.cancelButton} onPress={closePopups}>
                        <Text style={styles.cancelText}>{t('common.cancel')}</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </Pressable>
            </Modal>

            {/* Name */}
            <Text style={styles.label}>👨‍🌾 {t('auth.fullName')}</Text>
            <TextInput
              style={styles.input}
              placeholder={t('auth.enterYourName')}
              value={form.name}
              onChangeText={(v) => handleChange('name', v)}
            />
            {errors.name && <Text style={styles.error}>{errors.name}</Text>}

            {/* Phone */}
            <Text style={styles.label}>📱 {t('auth.phoneNumber')}</Text>
            <TextInput
              style={styles.input}
              keyboardType="phone-pad"
              placeholder={t('auth.phoneNumber')}
              value={form.phone}
              onChangeText={(v) => handleChange('phone', v)}
            />
            {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

            {/* Village */}
            <Text style={styles.label}>🏡 {t('auth.village')}</Text>
            <TextInput
              style={styles.input}
              placeholder={t('auth.enterVillage')}
              value={form.village}
              onChangeText={(v) => handleChange('village', v)}
            />
            {errors.village && <Text style={styles.error}>{errors.village}</Text>}

            {/* Land */}
            <Text style={styles.label}>🌾 {t('auth.landSize')}</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder={t('auth.enterLandSize')}
              value={form.landSize}
              onChangeText={(v) => handleChange('landSize', v)}
            />
            {errors.landSize && <Text style={styles.error}>{errors.landSize}</Text>}

            {/* Crops */}
            <Text style={styles.label}>🌱 {t('auth.mainCrops')}</Text>

            <TouchableOpacity style={styles.input} onPress={toggleDropdown}>
              <View style={styles.chipContainer}>
                {selectedCrops.length === 0 ? (
                  <Text style={{ color: '#999' }}>{t('auth.selectCrops')}</Text>
                ) : (
                  selectedCrops.map((crop: any) => (
                    <View key={crop} style={styles.chip}>
                      <Text style={styles.chipText}>{crop}</Text>
                      <TouchableOpacity onPress={() => removeCrop(crop)}>
                        <Text style={styles.remove}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  ))
                )}
              </View>
            </TouchableOpacity>

            {/* Animated Dropdown */}
            <Animated.View style={[styles.dropdown, { height: dropdownHeight }]}>
              <ScrollView nestedScrollEnabled>
                {cropOptions.map((crop) => (
                  <TouchableOpacity
                    key={crop}
                    style={styles.dropdownItem}
                    onPress={() => toggleCrop(crop)}
                  >
                    <Text>{crop}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </Animated.View>

            {errors.crops && <Text style={styles.error}>{errors.crops}</Text>}

            {/* Password */}
            <Text style={styles.label}>🔒 {t('auth.password')}</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              placeholder={t('auth.createPassword')}
              value={form.password}
              onChangeText={(v) => handleChange('password', v)}
            />
            {errors.password && <Text style={styles.error}>{errors.password}</Text>}

            {/* Button */}
            <TouchableOpacity style={styles.button} onPress={handleSignup}>
              <Text style={styles.buttonText}>{t('auth.register')}</Text>
            </TouchableOpacity>

          </View>

        </ScrollView>
      </View>

      {/* Loader */}
      <Loader
        visible={isLoading}
        text={t('auth.creatingAccount')}
      />
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fff5',
  },

  titleCard: {
    width: '90%',
    maxWidth: 400,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 6,
  },

  scrollContent: {
    alignItems: 'center',
    paddingBottom: 40,
  },

  card: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 6,
    position: 'relative',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },

  input: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    margin: 3,
  },

  chipText: {
    color: '#2e7d32',
    marginRight: 5,
  },

  remove: {
    color: 'red',
    fontWeight: 'bold',
  },

  dropdown: {
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },

  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  error: {
    color: 'red',
    marginBottom: 10,
    fontSize: 12,
  },

  button: {
    backgroundColor: '#2e7d32',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  backButton: {
    fontSize: 18,
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  loginButton: {
    fontSize: 18,
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  scrollWrapper: {
    flex: 1,
    width: '100%',
    position: 'relative',
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
  },

  cardWithZIndex: {
    zIndex: 2,
  },

  imageContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },

  cancelButton: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },

  cancelText: {
    color: '#444',
    fontWeight: '600',
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#2e7d32',
  },

  imagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },

  imagePlaceholderText: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: '80%',
    maxWidth: 300,
    alignItems: 'center',
  },

  modalButton: {
    backgroundColor: '#e8f5e9',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
  },

  modalButtonText: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  modalMessage: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
});