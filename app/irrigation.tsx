import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import PageHeader from '@/components/ui/PageHeader';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import { Ionicons } from '@expo/vector-icons';

const initialFields = [
  {
    id: 'wheat',
    name: 'Wheat Field',
    crop: 'Wheat',
    area: '5 acres',
    lastWatered: '2 days ago',
    nextIrrigation: 'Today evening',
    recommendedLiters: 120,
    status: 'Needs Water',
  },
  {
    id: 'maize',
    name: 'Maize Field',
    crop: 'Maize',
    area: '4 acres',
    lastWatered: '3 days ago',
    nextIrrigation: 'Tomorrow morning',
    recommendedLiters: 100,
    status: 'Needs Water',
  },
  {
    id: 'cotton',
    name: 'Cotton Field',
    crop: 'Cotton',
    area: '3 acres',
    lastWatered: '1 day ago',
    nextIrrigation: 'Tomorrow evening',
    recommendedLiters: 80,
    status: 'Healthy',
  },
];

const IrrigationScreen = () => {
  const { t } = useLocalization();
  const [fields, setFields] = useState(initialFields);
  const [selectedField, setSelectedField] = useState(initialFields[0].id);

  const handleMarkIrrigated = (fieldId: string) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === fieldId
          ? { ...field, status: 'Irrigated', lastWatered: 'Just now', nextIrrigation: 'In 3 days' }
          : field
      )
    );

    Alert.alert(
      t('common.success', 'Success'),
      t('irrigation.markedCompleted', 'Irrigation logged for the field.')
    );
  };

  const currentField = fields.find((field) => field.id === selectedField) ?? fields[0];

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title={t('irrigation.title', 'Irrigation Plan')} backRoute="/(tabs)/home" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <View style={styles.bannerHeader}>
            <Text style={styles.bannerLabel}>{t('irrigation.keepCropGreen', 'Keep your crops green')}</Text>
            <Ionicons name="water" size={24} color={Colors.white} />
          </View>
          <Text style={styles.bannerTitle}>{t('irrigation.nextIrrigation', 'Next irrigation')}</Text>
          <Text style={styles.bannerValue}>{t('irrigation.weatherSuggestion', 'Light rain expected tomorrow. Plan today’s watering accordingly.')}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('irrigation.fieldsToWater', 'Fields to water')}</Text>
          {fields.map((field) => (
            <TouchableOpacity
              key={field.id}
              style={[styles.fieldCard, selectedField === field.id && styles.fieldCardSelected]}
              onPress={() => setSelectedField(field.id)}
            >
              <View>
                <Text style={styles.fieldName}>{field.name}</Text>
                <Text style={styles.fieldSubtitle}>{field.crop} • {field.area}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>{field.status}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('irrigation.actionSteps', 'Step-by-step guide')}</Text>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>1</Text>
            <View style={styles.stepTextWrap}>
              <Text style={styles.stepTitle}>{t('irrigation.stepCheckWeather', 'Check weather forecast')}</Text>
              <Text style={styles.stepDescription}>{t('irrigation.stepCheckWeatherDesc', 'Use the weather card to plan watering with rain forecasts.')}</Text>
            </View>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>2</Text>
            <View style={styles.stepTextWrap}>
              <Text style={styles.stepTitle}>{t('irrigation.stepChooseField', 'Choose a field')}</Text>
              <Text style={styles.stepDescription}>{t('irrigation.stepChooseFieldDesc', 'Tap the field card to view its watering needs.')}</Text>
            </View>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>3</Text>
            <View style={styles.stepTextWrap}>
              <Text style={styles.stepTitle}>{t('irrigation.stepMarkDone', 'Mark irrigation done')}</Text>
              <Text style={styles.stepDescription}>{t('irrigation.stepMarkDoneDesc', 'Log the water applied to keep track of your field.')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('irrigation.selectedField', 'Selected field')}</Text>
          <View style={styles.detailCard}>
            <View style={styles.detailHeader}>
              <Text style={styles.detailName}>{currentField.name}</Text>
              <Text style={styles.detailStatus}>{currentField.status}</Text>
            </View>
            <Text style={styles.detailLine}>{t('irrigation.lastWatered', 'Last watered')}: {currentField.lastWatered}</Text>
            <Text style={styles.detailLine}>{t('irrigation.nextIrrigationSchedule', 'Next irrigation')}: {currentField.nextIrrigation}</Text>
            <Text style={styles.detailLine}>{t('irrigation.recommendedAmount', 'Recommended water')}: {currentField.recommendedLiters} L</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => handleMarkIrrigated(currentField.id)}
            >
              <Text style={styles.primaryButtonText}>{t('irrigation.markIrrigated', 'Mark irrigated')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default IrrigationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  bannerCard: {
    backgroundColor: Colors.primary,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
  },
  bannerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bannerLabel: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  bannerTitle: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  bannerValue: {
    color: Colors.white,
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 12,
  },
  fieldCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  fieldCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#eef7ff',
  },
  fieldName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  fieldSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: Colors.sky,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
  },
  statusBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.earth,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: '700',
    marginRight: 12,
  },
  stepTextWrap: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  detailStatus: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.secondary,
  },
  detailLine: {
    fontSize: 13,
    color: '#555',
    marginBottom: 8,
  },
  primaryButton: {
    marginTop: 14,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});