import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import PageHeader from '@/components/ui/PageHeader';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import { Ionicons } from '@expo/vector-icons';

const metrics = [
  { id: 'yield', label: 'Yield estimate', value: '18 tons', color: Colors.primary, icon: 'bar-chart' },
  { id: 'water', label: 'Water used', value: '260 L/day', color: Colors.sky, icon: 'water' },
  { id: 'pest', label: 'Pest risk', value: 'Low', color: Colors.accent, icon: 'bug' },
  { id: 'growth', label: 'Growth score', value: '82%', color: Colors.earth, icon: 'leaf' },
];

const insights = [
  { id: 1, title: 'Wheat is ready for next spray', description: 'Monitor wheat for early rust signs before harvest.' },
  { id: 2, title: 'Maize needs 1 irrigation cycle', description: 'Water maize field tonight if no rain arrives.' },
  { id: 3, title: 'Market strength', description: 'Wheat prices are rising. Plan sale in 5 days.' },
];

const AnalyticsScreen = () => {
  const { t } = useLocalization();
  const [reportSaved, setReportSaved] = useState(false);

  const handleSaveReport = () => {
    setReportSaved(true);
    Alert.alert(t('common.success', 'Success'), t('analytics.reportSaved', 'Farm analytics report saved for later.'));
  };

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title={t('analytics.title', 'Farm Analytics')} backRoute="/(tabs)/home" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.overviewTitle}>{t('analytics.overviewTitle', 'Field performance overview')}</Text>
        <Text style={styles.overviewSubtitle}>{t('analytics.overviewSubtitle', 'Simple farm insights to decide your next step.')}</Text>

        <View style={styles.metricGrid}>
          {metrics.map((metric) => (
            <View key={metric.id} style={[styles.metricCard, { borderLeftColor: metric.color }]}>
              <View style={[styles.metricIcon, { backgroundColor: metric.color }]}>
                <Ionicons name={metric.icon as any} size={18} color="#fff" />
              </View>
              <Text style={styles.metricLabel}>{metric.label}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('analytics.topInsights', 'Top insights')}</Text>
          {insights.map((item) => (
            <View key={item.id} style={styles.insightCard}>
              <Text style={styles.insightTitle}>{item.title}</Text>
              <Text style={styles.insightDescription}>{item.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('analytics.nextAction', 'Next step')}</Text>
          <View style={styles.nextCard}>
            <Text style={styles.nextLabel}>{t('analytics.recommendationLabel', 'Recommendation')}</Text>
            <Text style={styles.nextValue}>{t('analytics.recommendationValue', 'Water maize tonight and inspect cotton leaves tomorrow.')}</Text>
            <TouchableOpacity style={styles.primaryButton} onPress={handleSaveReport}>
              <Text style={styles.primaryButtonText}>{t('analytics.saveReport', 'Save report')}</Text>
            </TouchableOpacity>
            {reportSaved && <Text style={styles.noteText}>{t('analytics.reportSavedNote', 'Report saved. Open it anytime from your analytics history.')}</Text>}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AnalyticsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  overviewTitle: {
    fontSize: 18,
    color: Colors.primary,
    fontWeight: '700',
    marginBottom: 6,
  },
  overviewSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 18,
    lineHeight: 20,
  },
  metricGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderColor: Colors.primary,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  metricIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  metricValue: {
    fontSize: 18,
    color: Colors.primary,
    fontWeight: '700',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '700',
    marginBottom: 12,
  },
  insightCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  insightTitle: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '700',
    marginBottom: 6,
  },
  insightDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  nextCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  nextLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  nextValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 14,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  noteText: {
    fontSize: 12,
    color: '#555',
    lineHeight: 18,
  },
});