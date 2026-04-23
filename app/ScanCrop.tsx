import BackCTA from '@/components/ui/BackCTA';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

// ============ COLOR & THEME ============
const COLORS = {
  primary: '#2e7d32',
  lightGreen: '#a5d6a7',
  background: '#f1f8e9',
  textDark: '#1b5e20',
  white: '#ffffff',
  success: '#4caf50',
  warning: '#ff9800',
  danger: '#f44336',
  info: '#2196f3',
};

// ============ TYPES & INTERFACES ============
interface ReportItem {
  id: string;
  label: string;
  value: string;
  status: 'good' | 'warning' | 'danger';
  icon: string;
  description?: string;
  severity?: number; // 0-100 scale for visualization (optional)
}

interface CropAnalysisReport {
  cropName: string;
  overallHealth: 'Healthy' | 'Fair' | 'Poor';
  timestamp: string;
  farmerName?: string;
  scanDate?: string;
  scanTime?: string;
  parameters: ReportItem[];
}

// ============ DUMMY DATA GENERATOR ============
const generateDummyReport = (): CropAnalysisReport => {
  const now = new Date();
  return {
    cropName: 'Tomato Plant',
    overallHealth: 'Fair',
    timestamp: now.toLocaleString(),
    farmerName: 'John Doe',
    scanDate: now.toLocaleDateString(),
    scanTime: now.toLocaleTimeString(),
    parameters: [
      {
        id: 'health',
        label: 'Overall Health',
        value: 'Good',
        status: 'good',
        icon: '🌿',
        description: 'Plant is thriving well',
        severity: 20,
      },
      {
        id: 'watering',
        label: 'Watering Needs',
        value: 'Needed',
        status: 'warning',
        icon: '💧',
        description: 'Soil moisture is below optimal level',
        severity: 65,
      },
      {
        id: 'pesticide',
        label: 'Pesticide Treatment',
        value: 'Required',
        status: 'danger',
        icon: '🐛',
        description: 'Detected early signs of pest infestation',
        severity: 75,
      },
      {
        id: 'nitrogen',
        label: 'Nitrogen Level',
        value: 'Low',
        status: 'warning',
        icon: '🔬',
        description: 'Plant shows nitrogen deficiency signs',
        severity: 60,
      },
      {
        id: 'phosphorus',
        label: 'Phosphorus Level',
        value: 'Adequate',
        status: 'good',
        icon: '⚡',
        description: 'Phosphorus levels are within normal range',
        severity: 30,
      },
      {
        id: 'potassium',
        label: 'Potassium Level',
        value: 'Low',
        status: 'warning',
        icon: '🧪',
        description: 'Potassium content needs replenishment',
        severity: 55,
      },
      {
        id: 'calcium',
        label: 'Calcium Content',
        value: 'Critical',
        status: 'danger',
        icon: '🦴',
        description: 'Severe calcium deficiency detected',
        severity: 85,
      },
      {
        id: 'moisture',
        label: 'Soil Moisture',
        value: 'Dry',
        status: 'danger',
        icon: '🌡️',
        description: 'Soil is too dry, irrigation needed',
        severity: 80,
      },
      {
        id: 'sunlight',
        label: 'Sunlight Exposure',
        value: 'Optimal',
        status: 'good',
        icon: '☀️',
        description: 'Plant receiving adequate sunlight',
        severity: 25,
      },
      {
        id: 'tonics',
        label: 'Plant Tonics Required',
        value: 'Yes',
        status: 'warning',
        icon: '💉',
        description: 'Booster treatments recommended for growth boost',
        severity: 50,
      },
    ],
  };
};
const createReportHtml = (report: CropAnalysisReport, imageUri: string) => {
  const statusStyles = {
    good: '#4caf50',
    warning: '#ff9800',
    danger: '#f44336',
  };

  const summaryStats = {
    good: report.parameters.filter((p) => p.status === 'good').length,
    warning: report.parameters.filter((p) => p.status === 'warning').length,
    danger: report.parameters.filter((p) => p.status === 'danger').length,
  };

  const goodItems = report.parameters.filter((item) => item.status === 'good');
  const badItems = report.parameters.filter((item) => item.status !== 'good');

  const goodHtml = goodItems.length
    ? `<ul>${goodItems
        .map(
          (item) =>
            `<li><strong>${item.label}:</strong> ${item.value}${item.description ? ` - ${item.description}` : ''}</li>`
        )
        .join('')}</ul>`
    : '<p>No positive highlights available.</p>';

  const badHtml = badItems.length
    ? `<ul>${badItems
        .map(
          (item) =>
            `<li><strong>${item.label}:</strong> ${item.value}${item.description ? ` - ${item.description}` : ''}</li>`
        )
        .join('')}</ul>`
    : '<p>No issues detected.</p>';

  const cardsHtml = report.parameters
    .map((item) => `
      <div class="small-card ${item.status}">
        <div class="small-card-title">${item.icon} ${item.label}</div>
        <div class="small-card-row"><span>Value:</span><span>${item.value}</span></div>
        ${item.description ? `<div class="small-card-row"><span>Description:</span><span>${item.description}</span></div>` : ''}
        <div class="small-card-row"><span>Severity:</span><span>${item.severity ?? 0}%</span></div>
      </div>
    `)
    .join('');

  const scanDate = report.scanDate || report.timestamp.split(',')[0] || report.timestamp;
  const scanTime = report.scanTime || report.timestamp.split(',')[1]?.trim() || report.timestamp;

  return `
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Crop Analysis Report</title>
        <style>
          body { margin: 0; padding: 24px; font-family: Arial, Helvetica, sans-serif; color: #1b5e20; background: #ffffff; }
          .header { text-align: center; margin-bottom: 24px; }
          .title { font-size: 28px; margin: 0 0 8px; color: #2e7d32; }
          .subtitle { font-size: 14px; margin: 0; color: #555; }
          .section { margin-bottom: 22px; }
          .section-title { display: block; margin-bottom: 12px; font-size: 18px; color: #2e7d32; padding-left: 10px; border-left: 5px solid #2e7d32; }
          .two-column { display: flex; gap: 16px; flex-wrap: wrap; }
          .column { flex: 1; min-width: 240px; background: #f7fff5; border-radius: 16px; padding: 18px; box-sizing: border-box; border: 1px solid #dfead9; }
          .column-title { font-size: 16px; font-weight: 700; margin-bottom: 12px; color: #2e7d32; }
          .info-row { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
          .info-item { flex: 1; min-width: 120px; background: #ffffff; border: 1px solid #d8e8d0; border-radius: 12px; padding: 12px 14px; }
          .info-label { font-size: 11px; color: #777; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; }
          .info-value { font-size: 14px; font-weight: 700; color: #1b5e20; }
          .image-wrap { margin: 0; text-align: center; }
          .image-wrap img { width: 100%; height: auto; border-radius: 14px; border: 1px solid #d8e8d0; }
          ul { padding-left: 18px; margin: 0; }
          li { margin-bottom: 8px; font-size: 13px; line-height: 1.5; color: #3c5d3c; }
          .note-box { background: #ffffff; border: 1px solid #d8e8d0; border-radius: 14px; padding: 16px; min-height: 180px; }
          .good-box { border-color: #4caf50; }
          .bad-box { border-color: #f44336; }
          .note-title { font-size: 15px; font-weight: 700; margin-bottom: 10px; }
          .small-card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
          .small-card { background: #ffffff; border-radius: 14px; padding: 16px; border-left: 5px solid #2e7d32; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
          .small-card.good { border-color: #4caf50; }
          .small-card.warning { border-color: #ff9800; }
          .small-card.danger { border-color: #f44336; }
          .small-card-title { font-size: 14px; font-weight: 700; margin-bottom: 10px; }
          .small-card-row { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; color: #4a4a4a; margin-bottom: 8px; }
          .small-card-row span:first-child { font-weight: 600; color: #1b5e20; }
          .footer { margin-top: 28px; padding-top: 18px; border-top: 1px solid #dcdcdc; font-size: 12px; color: #666; text-align: center; line-height: 1.6; }
          .status-pill { display: inline-block; padding: 8px 12px; border-radius: 999px; color: #ffffff; font-weight: 700; font-size: 13px; }
          .status-Healthy { background: #4caf50; }
          .status-Fair { background: #ff9800; }
          .status-Poor { background: #f44336; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 class="title">FISD Crop Analysis Report</h1>
          <p class="subtitle">Generated on ${report.timestamp}</p>
        </div>

        <div class="section">
          <div class="section">
          <div class="section-title">Scan Overview</div>
          <div class="two-column">
            <div class="column">
              <div class="column-title">Scanned Crop Image</div>
              <div class="image-wrap">
                ${imageUri ? `<img src="${imageUri}" alt="Crop image" />` : '<div style="padding: 32px; color: #777; background: #f3f7f2; border-radius: 12px;">No image provided</div>'}
              </div>
            </div>
            <div class="column">
              <div class="column-title">Scan Details</div>
              <div class="info-row">
                <div class="info-item">
                  <div class="info-label">Farmer Name</div>
                  <div class="info-value">${report.farmerName || 'Unknown Farmer'}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">Date Scanned</div>
                  <div class="info-value">${scanDate}</div>
                </div>
              </div>
              <div class="info-row" style="margin-top: 12px;">
                <div class="info-item">
                  <div class="info-label">Time Scanned</div>
                  <div class="info-value">${scanTime}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">Crop Status</div>
                  <div class="info-value"><span class="status-pill status-${report.overallHealth}">${report.overallHealth}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Analysis Highlights</div>
          <div class="two-column">
            <div class="column note-box good-box">
              <div class="note-title">Good Things</div>
              ${goodHtml}
            </div>
            <div class="column note-box bad-box">
              <div class="note-title">Bad Things (Highlights)</div>
              ${badHtml}
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Detailed Parameter Cards</div>
          <div class="small-card-grid">
            ${cardsHtml}
          </div>
        </div>

        <div class="footer">
          <div>App: FISD</div>
          <div>Need help? Contact support at support@fisd.app</div>
        </div>
      </body>
    </html>
  `;
};
// ============ REPORT CARD COMPONENT ============
interface ReportCardProps {
  item: ReportItem;
}

const ReportCard: React.FC<ReportCardProps> = ({ item }) => {
  const statusColor = {
    good: COLORS.success,
    warning: COLORS.warning,
    danger: COLORS.danger,
  }[item.status];

  return (
    <View style={[styles.reportCard, { borderLeftColor: statusColor }]}>
      <View style={styles.cardHeader}>
        <Text style={styles.reportIcon}>{item.icon}</Text>
        <View style={styles.cardContent}>
          <Text style={styles.reportLabel}>{item.label}</Text>
          <Text
            style={[
              styles.reportValue,
              { color: statusColor },
            ]}
          >
            {item.value}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: statusColor },
          ]}
        >
          <Text style={styles.statusText}>
            {item.status === 'good' ? '✓' : item.status === 'warning' ? '!' : '✕'}
          </Text>
        </View>
      </View>
      {item.description && (
        <Text style={styles.cardDescription}>{item.description}</Text>
      )}
      {item.severity !== undefined && (
        <View style={styles.severityContainer}>
          <View style={styles.severityBar}>
            <View
              style={[
                styles.severityFill,
                {
                  width: `${item.severity}%`,
                  backgroundColor: statusColor,
                },
              ]}
            />
          </View>
          <Text style={styles.severityText}>{item.severity}% Severity</Text>
        </View>
      )}
    </View>
  );
};

// ============ MAIN COMPONENT ============
export default function ScanCrop() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [report, setReport] = useState<CropAnalysisReport | null>(null);
  const [selectedOption, setSelectedOption] = useState<'gallery' | 'camera' | null>(null);

  // 📷 Open Camera
  const openCamera = () => {
    setSelectedOption('camera');
    launchCamera({ mediaType: 'photo' }, (res) => {
      if (res.assets && res.assets[0].uri) {
        setImage(res.assets[0].uri);
        setReport(null);
      }
    });
  };

  // 🖼 Open Gallery
  const openGallery = () => {
    setSelectedOption('gallery');
    launchImageLibrary({ mediaType: 'photo' }, (res) => {
      if (res.assets && res.assets[0].uri) {
        setImage(res.assets[0].uri);
        setReport(null);
      }
    });
  };

  // 🧠 Analyse Crop
  const analyseCrop = async () => {
    setLoading(true);

    // Simulate API call with delay
    setTimeout(() => {
      const dummyReport = generateDummyReport();
      setReport(dummyReport);
      setLoading(false);
    }, 2000);
  };

  // � Download PDF report
  const downloadReport = async () => {
    if (!report) return;
    setExporting(true);

    try {
      const html = createReportHtml(report, image ?? '');
      const { uri } = await Print.printToFileAsync({ html, width: 612, height: 792 });
      const targetFilename = 'report analysis.pdf';
      const targetUri = FileSystem.Paths.join(FileSystem.Paths.document, targetFilename);

      await FileSystem.deleteAsync(targetUri, { idempotent: true });
      await FileSystem.copyAsync({ from: uri, to: targetUri });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(targetUri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Share FISD report',
          UTI: 'com.adobe.pdf',
        });
      } else {
        Alert.alert('Report saved', `PDF saved as ${targetFilename}`);
      }
    } catch (error) {
      Alert.alert('Error', 'Could not generate the report PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  // �🔄 Reset to select new image
  const resetScan = () => {
    setImage(null);
    setReport(null);
    setSelectedOption(null);
  };

  // ============ UI: SELECTION SCREEN ============
  if (!image) {
    return (
      <ScrollView style={styles.container}>
        <BackCTA title="🌾 Scan Your Crop" />
        
        <View style={styles.descriptionSection}>
          <Text style={styles.descriptionText}>
            Select how you'd like to scan your crop for analysis
          </Text>
        </View>

        <View style={styles.optionRow}>
          {/* Camera Option */}
          <TouchableOpacity style={styles.option} onPress={openCamera}>
            <View style={styles.optionIconContainer}>
              <Text style={styles.optionIcon}>📷</Text>
            </View>
            <Text style={styles.optionLabel}>Camera</Text>
            <Text style={styles.optionSubtext}>Live from device</Text>
          </TouchableOpacity>

          {/* Gallery Option */}
          <TouchableOpacity style={styles.option} onPress={openGallery}>
            <View style={styles.optionIconContainer}>
              <Text style={styles.optionIcon}>🖼</Text>
            </View>
            <Text style={styles.optionLabel}>Gallery</Text>
            <Text style={styles.optionSubtext}>From storage</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // ============ UI: PREVIEW & ANALYSIS SCREEN ============
  if (image && !report) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.previewScrollContent}>
          <BackCTA title="🌾 Scan Your Crop" />

          <View style={styles.previewSection}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: image }} style={styles.image} />
              <View style={styles.cameraBadge}>
                <Text style={styles.cameraBadgeText}>
                  {selectedOption === 'camera' ? '📷 Camera' : '🖼️ Gallery'}
                </Text>
              </View>
            </View>

            <Text style={styles.imageInfo}>
              Image ready for analysis. Click the button below to proceed.
            </Text>

            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Analysing your crop...</Text>
              </View>
            )}
          </View>
        </ScrollView>

        <View style={styles.previewFooter}>
          {!loading && (
            <TouchableOpacity
              style={[styles.analyseBtn, styles.footerButton]}
              onPress={analyseCrop}
            >
              <Text style={styles.analyseBtnText}>Analyse Crop</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[styles.changeBtn, styles.footerButton]}
            onPress={resetScan}
          >
            <Text style={styles.changeBtnText}>Change Image</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ============ UI: REPORT SCREEN ============
  if (report) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={true}>
        <BackCTA title="🌾 Crop Analysis Report" />

        {/* Header with Overall Health */}
        <View style={styles.reportHeader}>
          <Text style={styles.cropName}>{report.cropName}</Text>
          <View
            style={[
              styles.healthBadge,
              {
                backgroundColor:
                  report.overallHealth === 'Healthy'
                    ? COLORS.success
                    : report.overallHealth === 'Fair'
                    ? COLORS.warning
                    : COLORS.danger,
              },
            ]}
          >
            <Text style={styles.healthText}>{report.overallHealth}</Text>
          </View>
          <Text style={styles.scanTime}>{report.timestamp}</Text>
        </View>

        {/* Image with Report Tag */}
        <View style={styles.reportImageContainer}>
          <Image source={{ uri: image }} style={styles.reportImage} />
          <View style={styles.reportTag}>
            <Text style={styles.reportTagText}>✓ Analysed</Text>
          </View>
        </View>

        {/* Parameters Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>📊 Analysis Summary</Text>
          <View style={styles.summaryStats}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                {report.parameters.filter((p) => p.status === 'good').length}
              </Text>
              <Text style={styles.statLabel}>Good</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: COLORS.warning }]}>
                {report.parameters.filter((p) => p.status === 'warning').length}
              </Text>
              <Text style={styles.statLabel}>Warning</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: COLORS.danger }]}>
                {report.parameters.filter((p) => p.status === 'danger').length}
              </Text>
              <Text style={styles.statLabel}>Critical</Text>
            </View>
          </View>
        </View>

        {/* Detailed Parameters */}
        <View style={styles.parametersSection}>
          <Text style={styles.parametersTitle}>🔍 Detailed Parameters</Text>

          {report.parameters.map((item) => (
            <ReportCard key={item.id} item={item} />
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.downloadBtn, exporting && styles.disabledButton]}
            onPress={downloadReport}
            disabled={exporting}
          >
            {exporting ? (
              <Text style={styles.downloadBtnText}>Generating PDF...</Text>
            ) : (
              <Text style={styles.downloadBtnText}>📥 Download Report</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.scanAgainBtn}
            onPress={resetScan}
          >
            <Text style={styles.scanAgainBtnText}>🔄 Scan Another Crop</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }
}

// ============ STYLES ============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Selection Screen Styles
  descriptionSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  descriptionText: {
    fontSize: 14,
    color: COLORS.textDark,
    textAlign: 'center',
    lineHeight: 20,
  },

  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 16,
  },

  option: {
    flex: 1,
    backgroundColor: COLORS.lightGreen,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },

  optionIconContainer: {
    marginBottom: 12,
  },

  optionIcon: {
    fontSize: 48,
  },

  optionLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 4,
  },

  optionSubtext: {
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 4,
  },

  // Preview Screen Styles
  previewSection: {
    // paddingHorizontal: 16,
    // paddingVertical: 24,
    alignItems: 'center',
    marginTop: 20,
    paddingBottom: 180,
  },

  previewScrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },

  previewFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingVertical: 18,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: '#d0d0d0',
  },

  footerButton: {
    marginBottom: 12,
  },

  imageContainer: {
    position: 'relative',
    marginBottom: 20,
  },

  image: {
    // width: Dimensions.get('window').width - 32,
    width: 260,
    height: 300,
    borderRadius: 16,
    backgroundColor: '#e0e0e0',
  },

  cameraBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  cameraBadgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },

  imageInfo: {
    fontSize: 14,
    color: COLORS.textDark,
    marginBottom: 20,
    textAlign: 'center',
  },

  analyseBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    elevation: 3,
  },

  analyseBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },

  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },

  loadingText: {
    marginTop: 12,
    color: COLORS.textDark,
    fontSize: 14,
    fontWeight: '500',
  },

  changeBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    width: '100%',
  },

  changeBtnText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },

  // Report Screen Styles
  reportHeader: {
    backgroundColor: COLORS.lightGreen,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },

  cropName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 8,
  },

  healthBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 8,
  },

  healthText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },

  scanTime: {
    fontSize: 11,
    color: COLORS.textDark,
    opacity: 0.7,
  },

  reportImageContainer: {
    position: 'relative',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
  },

  reportImage: {
    width: Math.min(Dimensions.get('window').width - 32, 370),
    height: 300,
    borderRadius: 12,
    alignSelf: 'center',
  },

  reportTag: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: COLORS.success,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  reportTagText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },

  summarySection: {
    marginHorizontal: 16,
    marginVertical: 16,
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 12,
  },

  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    borderLeftWidth: 4,
  },

  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.success,
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 12,
    color: COLORS.textDark,
    fontWeight: '500',
  },

  parametersSection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  parametersTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 12,
  },

  reportCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
    elevation: 2,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  reportIcon: {
    fontSize: 24,
    marginRight: 12,
  },

  cardContent: {
    flex: 1,
  },

  reportLabel: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },

  reportValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.warning,
    marginTop: 2,
  },

  statusBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  statusText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },

  cardDescription: {
    fontSize: 12,
    color: '#999',
    lineHeight: 16,
    marginTop: 6,
  },

  severityContainer: {
    marginTop: 10,
  },

  severityBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },

  severityFill: {
    height: '100%',
  },

  severityText: {
    fontSize: 11,
    color: '#999',
    fontWeight: '500',
  },

  actionButtons: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 12,
  },

  downloadBtn: {
    backgroundColor: COLORS.info,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  downloadBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },

  scanAgainBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  scanAgainBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
