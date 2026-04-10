import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Animated,
  Alert,
  TouchableWithoutFeedback,
  Image,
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
  const { signup, isLoading } = useAuth();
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

  const handleChange = (key:any, value:any) => {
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

  const toggleCrop = (crop:any) => {
    if (selectedCrops.includes(crop)) {
      setSelectedCrops(selectedCrops.filter(c => c !== crop));
    } else {
      setSelectedCrops([...selectedCrops, crop]);
    }
  };

  const removeCrop = (crop:any) => {
    setSelectedCrops(selectedCrops.filter(c => c !== crop));
  };

  const pickImage = async () => {
    Alert.alert(
      t('auth.selectImage'),
      t('auth.chooseImageSource'),
      [
        { text: t('auth.camera'), onPress: openCamera },
        { text: t('auth.gallery'), onPress: openGallery },
        { text: t('common.cancel'), style: 'cancel' },
      ]
    );
  };

  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      alert(t('auth.cameraPermissionRequired'));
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
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert(t('auth.galleryPermissionRequired'));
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

    try {
      await signup(finalData, imageUri || undefined);
      showToast(t('auth.signupSuccess'), 'success');
      router.replace('/(tabs)/home');
    } catch (error: any) {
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
      <TouchableWithoutFeedback onPress={() => setShowDropdown(false)}>
        <ScrollView contentContainerStyle={styles.scrollContent}>

          <View style={styles.card}>

            <Text style={styles.title}>🌾 {t('auth.farmerRegistration')}</Text>
            <Text style={styles.subtitle}>{t('auth.fillDetailsContinue')}</Text>

            {/* Farmer Image */}
            <Text style={styles.label}>📸 {t('auth.farmerImage')}</Text>
            <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
              {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.image} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>{t('auth.tapToAddImage')}</Text>
                </View>
              )}
            </TouchableOpacity>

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
      </TouchableWithoutFeedback>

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

  imageContainer: {
    alignItems: 'center',
    marginBottom: 15,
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
});