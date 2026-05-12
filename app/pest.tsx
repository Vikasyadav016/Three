import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import PageHeader from '@/components/ui/PageHeader';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import { Ionicons } from '@expo/vector-icons';

const pestAreas = [
  {
    id: 'cotton',
    name: 'Cotton Field',
    crop: 'Cotton',
    alert: 'Pest Alert',
    severity: 'Moderate',
    recommendation: 'Apply neem oil and inspect leaves every 12 hours.',
  },
  {
    id: 'maize',
    name: 'Maize Field',
    crop: 'Maize',
    alert: 'Watch closely',
    severity: 'Low',
    recommendation: 'Inspect for small holes and remove damaged leaves.',
  },
];

const treatments = [
  { id: 'neem', label: 'Neem oil spray', description: 'Safe organic treatment for early pest signs.' },
  { id: 'soap', label: 'Soap-water wash', description: 'Good for leaves with small insects.' },
  { id: 'rest', label: 'Monitor field', description: 'Continue to check the crop twice a day.' },
];

const PestScreen = () => {
  const { t } = useLocalization();
  const [selectedArea, setSelectedArea] = useState(pestAreas[0].id);
  const [selectedTreatment, setSelectedTreatment] = useState(treatments[0].id);
  const [actionDone, setActionDone] = useState(false);

  const currentArea = pestAreas.find((item) => item.id === selectedArea) ?? pestAreas[0];
  const treatment = treatments.find((item) => item.id === selectedTreatment) ?? treatments[0];

  const handleApplyTreatment = () => {
    setActionDone(true);
    Alert.alert(
      t('common.success', 'Success'),
      t('pest.treatmentLogged', 'Pest treatment logged. Check again in 12 hours.')
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title={t('pest.title', 'Pest Alert')} backRoute="/(tabs)/home" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <View style={styles.bannerHeader}>
            <Text style={styles.bannerLabel}>{t('pest.farmWatch', 'Farm watch')}</Text>
            <Ionicons name="bug" size={24} color={Colors.white} />
          </View>
          <Text style={styles.bannerTitle}>{t('pest.detectedIssue', 'Pest activity detected')}</Text>
          <Text style={styles.bannerValue}>{t('pest.stayCalm', 'Follow the steps below to protect your crop with simple actions.')}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('pest.affectedFields', 'Affected fields')}</Text>
          {pestAreas.map((area) => (
            <TouchableOpacity
              key={area.id}
              style={[styles.areaCard, selectedArea === area.id && styles.areaCardSelected]}
              onPress={() => {
                setSelectedArea(area.id);
                setActionDone(false);
              }}
            >
              <View>
                <Text style={styles.areaName}>{area.name}</Text>
                <Text style={styles.areaSubtitle}>{area.crop} • {area.severity}</Text>
              </View>
              <Text style={styles.areaAlert}>{area.alert}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('pest.quickSteps', 'Quick steps')}</Text>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>1</Text>
            <View style={styles.stepTextWrap}>
              <Text style={styles.stepTitle}>{t('pest.stepInspect', 'Inspect the leaves')}</Text>
              <Text style={styles.stepDescription}>{t('pest.stepInspectDesc', 'Look for spots, holes, and webbing on plant leaves.')}</Text>
            </View>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>2</Text>
            <View style={styles.stepTextWrap}>
              <Text style={styles.stepTitle}>{t('pest.stepChooseTreatment', 'Choose treatment')}</Text>
              <Text style={styles.stepDescription}>{t('pest.stepChooseTreatmentDesc', 'Select the safest remedy and apply it carefully.')}</Text>
            </View>
          </View>
          <View style={styles.stepItem}>
            <Text style={styles.stepNumber}>3</Text>
            <View style={styles.stepTextWrap}>
              <Text style={styles.stepTitle}>{t('pest.stepReview', 'Review again soon')}</Text>
              <Text style={styles.stepDescription}>{t('pest.stepReviewDesc', 'Inspect the crop again in 12 hours to make sure pests are under control.')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('pest.recommendedTreatment', 'Recommended treatment')}</Text>
          <View style={styles.detailCard}>
            <Text style={styles.detailName}>{treatment.label}</Text>
            <Text style={styles.detailDescription}>{treatment.description}</Text>
          </View>
          <Text style={styles.sectionSubtitle}>{t('pest.selectedField', 'Field')}</Text>
          <View style={styles.detailCard}>
            <Text style={styles.detailName}>{currentArea.name}</Text>
            <Text style={styles.detailDescription}>{currentArea.recommendation}</Text>
          </View>
          <Text style={styles.sectionSubtitle}>{t('pest.chooseTreatment', 'Choose a treatment')}</Text>
          {treatments.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.treatmentItem, selectedTreatment === item.id && styles.treatmentItemSelected]}
              onPress={() => setSelectedTreatment(item.id)}
            >
              <Text style={styles.treatmentLabel}>{item.label}</Text>
              <Text style={styles.treatmentDesc}>{item.description}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.primaryButton} onPress={handleApplyTreatment}>
            <Text style={styles.primaryButtonText}>{t('pest.applyTreatment', 'Apply treatment')}</Text>
          </TouchableOpacity>
          {actionDone && (
            <View style={styles.successMessage}>
              <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
              <Text style={styles.successText}>{t('pest.checkAgain', 'Great! Check the field again after 12 hours.')}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PestScreen;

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
    backgroundColor: Colors.accent,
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
  sectionSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  areaCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  areaCardSelected: {
    borderColor: Colors.accent,
    backgroundColor: '#fff4f6',
  },
  areaName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  areaSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  areaAlert: {
    marginTop: 8,
    color: Colors.accent,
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
    backgroundColor: Colors.primary,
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
    marginBottom: 12,
  },
  detailName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 8,
  },
  detailDescription: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
  treatmentItem: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  treatmentItemSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#eef7ff',
  },
  treatmentLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 6,
  },
  treatmentDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  successMessage: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f8ef',
    padding: 12,
    borderRadius: 14,
  },
  successText: {
    marginLeft: 10,
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
});