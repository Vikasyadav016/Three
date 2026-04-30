import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import BackCTA from '@/components/ui/BackCTA';
import Loader from '@/components/ui/Loader';
import NoDataFound from '@/components/ui/NoDataFound';
import { Colors } from '@/constants/colors';
import { apiGetScanById } from '@/services/api';
import { useToast } from '@/components/ui/ToastProvider';

const ScanDetailScreen = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const { id } = useLocalSearchParams();
  const [scan, setScan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const loadScan = async () => {
      try {
        setLoading(true);
        const { scan: fetchedScan } = await apiGetScanById(String(id));
        setScan(fetchedScan);
      } catch (error: any) {
        showToast(error.message || 'Failed to load scan details.', 'error');
      } finally {
        setLoading(false);
      }
    };

    loadScan();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <BackCTA title="Scan Details" onPress={() => router.back()} />
        <Loader visible={true} text="Loading scan details..." />
      </SafeAreaView>
    );
  }

  if (!scan) {
    return (
      <SafeAreaView style={styles.container}>
        <BackCTA title="Scan Details" onPress={() => router.back()} />
        <NoDataFound
          title="Scan not found"
          subtitle="This scan may have been removed or the ID is invalid."
          icon="alert-circle-outline"
        />
      </SafeAreaView>
    );
  }

  const report = scan.analysisReport || {};
  const statusColor =
    report.overallHealth === 'Healthy'
      ? Colors.primary
      : report.overallHealth === 'Fair'
      ? Colors.warning
      : Colors.danger;

  return (
    <SafeAreaView style={styles.container}>
      <BackCTA title="Scan Details" onPress={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: scan.image || 'https://via.placeholder.com/350x220' }}
          style={styles.scanImage}
        />
        <View style={styles.infoCard}>
          <View style={styles.headingRow}>
            <Text style={styles.cropName}>{scan.cropName}</Text>
            <View style={[styles.statusBadge, { backgroundColor: statusColor }]}
            >
              <Text style={styles.statusBadgeText}>{report.overallHealth || scan.status || 'Completed'}</Text>
            </View>
          </View>
          <Text style={styles.scanDate}>{new Date(scan.date).toLocaleString()}</Text>
          {scan.details ? <Text style={styles.scanSummary}>{scan.details}</Text> : null}
          {scan.result ? <Text style={styles.scanSummary}>{scan.result}</Text> : null}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Analysis Report</Text>
          {Array.isArray(report.parameters) && report.parameters.length > 0 ? (
            report.parameters.map((item: any) => (
              <View key={item.id || item.label} style={styles.reportItem}>
                <View style={styles.reportHeader}>
                  <Text style={styles.reportIcon}>{item.icon}</Text>
                  <View style={styles.reportHeading}>
                    <Text style={styles.reportLabel}>{item.label}</Text>
                    <Text style={[styles.reportValue, { color: item.status === 'good' ? Colors.good : item.status === 'warning' ? Colors.warning : Colors.danger }]}
                    >
                      {item.value}
                    </Text>
                  </View>
                </View>
                {item.description ? <Text style={styles.reportDescription}>{item.description}</Text> : null}
                {item.severity !== undefined ? (
                  <View style={styles.severityRow}>
                    <View style={styles.severityBar}>
                      <View style={[styles.severityFill, { width: `${item.severity}%`, backgroundColor: item.status === 'good' ? Colors.good : item.status === 'warning' ? Colors.warning : Colors.danger }]} />
                    </View>
                    <Text style={styles.severityText}>{item.severity}%</Text>
                  </View>
                ) : null}
              </View>
            ))
          ) : (
            <Text style={styles.noReportText}>No detailed report is available for this scan.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  scanImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: '#e8e8e8',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cropName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 12,
  },
  statusBadgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  scanDate: {
    color: '#666',
    fontSize: 13,
    marginBottom: 12,
  },
  scanSummary: {
    color: '#444',
    fontSize: 14,
    marginBottom: 6,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 12,
  },
  reportItem: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  reportIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  reportHeading: {
    flex: 1,
  },
  reportLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },
  reportValue: {
    fontSize: 14,
    marginTop: 4,
  },
  reportDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  severityRow: {
    marginTop: 10,
  },
  severityBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 6,
  },
  severityFill: {
    height: '100%',
  },
  severityText: {
    fontSize: 12,
    color: '#666',
  },
  noReportText: {
    fontSize: 14,
    color: '#666',
  },
});

export default ScanDetailScreen;
