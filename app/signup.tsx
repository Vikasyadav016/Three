import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';

const SignupScreen = () => {
  const router = useRouter();

  // ✅ Form State
  const [form, setForm] = useState({
    name: '',
    phone: '',
    village: '',
    landSize: '',
    password: '',
  });

  const [errors, setErrors] = useState<any>({});

  // ✅ Crop Multi Select State
  const [selectedCrops, setSelectedCrops] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const cropOptions = [
    '🌾 Wheat',
    '🌾 Rice',
    '🌽 Maize',
    '🍬 Sugarcane',
    '🧵 Cotton',
    '🌼 Mustard',
  ];

  // ✅ Handle Input Change
  const handleChange = (key:any, value:any) => {
    setForm({ ...form, [key]: value });
  };

  // ✅ Toggle Crop
  const toggleCrop = (crop:any) => {
    if (selectedCrops.includes(crop)) {
      setSelectedCrops(selectedCrops.filter(c => c !== crop));
    } else {
      setSelectedCrops([...selectedCrops, crop]);
    }
  };

  // ✅ Remove Crop
  const removeCrop = (crop:any) => {
    setSelectedCrops(selectedCrops.filter(c => c !== crop));
  };

  // ✅ Validation
  const validate = () => {
    let newErrors:any = {};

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

  // ✅ Submit
  const handleSignup = () => {
    if (!validate()) return;

    const finalData = {
      ...form,
      crops: selectedCrops,
    };

    console.log('Farmer Registered:', finalData);

    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.centerWrapper}>

        {/* Header */}
        <View style={styles.titleCard}>
          <TouchableOpacity onPress={() => router.navigate('/')}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>

        {/* Card */}
        <View style={styles.card}>

          <Text style={styles.title}>🌾 Farmer Registration</Text>
          <Text style={styles.subtitle}>Fill details to continue</Text>

          {/* Name */}
          <Text style={styles.label}>👨‍🌾 Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={form.name}
            onChangeText={(v) => handleChange('name', v)}
          />
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}

          {/* Phone */}
          <Text style={styles.label}>📱 Phone Number *</Text>
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            placeholder="10 digit number"
            value={form.phone}
            onChangeText={(v) => handleChange('phone', v)}
          />
          {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

          {/* Village */}
          <Text style={styles.label}>🏡 Village *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter village"
            value={form.village}
            onChangeText={(v) => handleChange('village', v)}
          />
          {errors.village && <Text style={styles.error}>{errors.village}</Text>}

          {/* Land */}
          <Text style={styles.label}>🌾 Land Size (Acres) *</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="e.g. 2"
            value={form.landSize}
            onChangeText={(v) => handleChange('landSize', v)}
          />
          {errors.landSize && <Text style={styles.error}>{errors.landSize}</Text>}

          {/* Crops Multi Select */}
          <Text style={styles.label}>🌱 Main Crops *</Text>

          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <View style={styles.chipContainer}>
              {selectedCrops.length === 0 ? (
                <Text style={{ color: '#999' }}>Select crops</Text>
              ) : (
                selectedCrops.map((crop) => (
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

          {showDropdown && (
            <View style={styles.dropdown}>
              {cropOptions.map((crop) => (
                <TouchableOpacity
                  key={crop}
                  style={styles.dropdownItem}
                  onPress={() => toggleCrop(crop)}
                >
                  <Text>{crop}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {errors.crops && <Text style={styles.error}>{errors.crops}</Text>}

          {/* Password */}
          <Text style={styles.label}>🔒 Password *</Text>
          <TextInput
            style={styles.input}
            secureTextEntry
            placeholder="Create password"
            value={form.password}
            onChangeText={(v) => handleChange('password', v)}
          />
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}

          {/* Button */}
          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fff5',
  },

  centerWrapper: {
     flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  titleCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 6,
    marginBottom: 20,
    
  },

  backButton: {
    fontSize: 18,
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
     shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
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
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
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
});