import PageHeader from '@/components/ui/PageHeader';
import Loader from '@/components/ui/Loader';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const COLORS = {
  primary: '#2e7d32',
  lightGreen: '#a5d6a7',
  background: '#f1f8e9',

  good: '#4caf50',
  warning: '#ff9800',
  danger: '#f44336',
  water: '#2196f3',

  textDark: '#1b5e20',
  white: '#ffffff',
};

export default function ScanCropScreen() {
  const [image, setImage] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<any>(null);

  // 📷 Camera
  const openCamera = () => {
    launchCamera({ mediaType: 'photo' }, (res) => {
      if (res.assets) {
        setImage(res.assets[0].uri);
        setReport(null);
      }
    });
  };

  // 🖼 Gallery
  const openGallery = () => {
    launchImageLibrary({ mediaType: 'photo' }, (res) => {
      if (res.assets) {
        setImage(res.assets[0].uri);
        setReport(null);
      }
    });
  };

  // 🧠 Dummy Analysis
  const analyseCrop = async () => {
    setLoading(true);

    setTimeout(() => {
      setReport([
        { label: 'Health', value: 'Good', color: COLORS.good, icon: '✅' },
        { label: 'Water', value: 'Needed', color: COLORS.water, icon: '💧' },
        { label: 'Pesticide', value: 'Required', color: COLORS.danger, icon: '🐛' },
        { label: 'Nutrients', value: 'Low Calcium', color: COLORS.warning, icon: '🧪' },
      ]);

      setLoading(false);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title='🌾 Scan Your Crop' />
      <ScrollView showsVerticalScrollIndicator={false}>
      {/* <Text style={styles.title}>🌾 Scan Your Crop</Text> */}

      {/* STEP 1: SELECT OPTION */}
      {!image && (
        <View style={styles.optionRow}>
          <TouchableOpacity style={styles.card} onPress={openCamera}>
            <Text style={styles.icon}>📷</Text>
            <Text style={styles.label}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={openGallery}>
            <Text style={styles.icon}>🖼</Text>
            <Text style={styles.label}>Gallery</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* STEP 2: IMAGE PREVIEW */}
      {image && (
        <View style={styles.previewSection}>
          <Image source={{ uri: image }} style={styles.image} />

          <Loader visible={loading} text="Analysing your crop..." />

          {!report && !loading && (
            <TouchableOpacity style={styles.analyseBtn} onPress={analyseCrop}>
              <Text style={styles.btnText}>Analyse Crop</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* STEP 3: RESULT */}
      {report && (
        <View style={styles.reportContainer}>
          <Text style={styles.reportTitle}>🌱 Crop Report</Text>

          {report.map((item:any, index:any) => (
            <View
              key={index}
              style={[styles.reportCard, { backgroundColor: item.color }]}
            >
              <Text style={styles.reportIcon}>{item.icon}</Text>
              <View>
                <Text style={styles.reportLabel}>{item.label}</Text>
                <Text style={styles.reportValue}>{item.value}</Text>
              </View>
            </View>
          ))}

          {/* 🔁 Scan Again */}
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={() => {
              setImage(null);
              setReport(null);
            }}
          >
            <Text style={styles.resetText}>🔄 Scan Another Crop</Text>
          </TouchableOpacity>
        </View>
      )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 20,
  },

  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  card: {
    backgroundColor: COLORS.lightGreen,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    width: '40%',
    elevation: 4,
  },

  icon: { fontSize: 42 },
  label: { marginTop: 10, fontSize: 16, fontWeight: 'bold' },

  previewSection: {
    alignItems: 'center',
    marginTop: 20,
  },

  image: {
    width: 260,
    height: 260,
    borderRadius: 12,
    marginBottom: 20,
  },

  analyseBtn: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
  },

  btnText: {
    color: '#fff',
    fontSize: 18,
  },

  reportContainer: {
    marginTop: 30,
  },

  reportTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  reportIcon: {
    fontSize: 28,
    marginRight: 15,
  },

  reportLabel: {
    color: '#fff',
    fontSize: 14,
  },

  reportValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  resetBtn: {
    marginTop: 20,
    backgroundColor: '#1b5e20',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  resetText: {
    color: '#fff',
    fontSize: 16,
  },
});