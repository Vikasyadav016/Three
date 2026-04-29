import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';

export interface ReportItem {
  id: string;
  label: string;
  value: string;
  status: 'good' | 'warning' | 'danger';
  icon: string;
  description?: string;
  severity?: number;
}

export interface CropAnalysisReport {
  cropName: string;
  overallHealth: 'Healthy' | 'Fair' | 'Poor';
  timestamp: string;
  farmerName?: string;
  scanDate?: string;
  scanTime?: string;
  parameters: ReportItem[];
}

// Type for translation function
type TranslationFunction = (key: string, fallback?: string) => string;

// ============ PDF TEMPLATE GENERATOR ============
/**
 * Generates HTML content for the crop analysis report PDF.
 * This function is designed to be scalable and dynamic:
 * - Automatically adapts to any number of parameters
 * - Supports different crop types and health statuses
 * - Includes visual elements like status colors and severity bars
 * - Developer-friendly: easy to modify styles, add sections, or customize layout
 */
const createReportHtml = (report: CropAnalysisReport, imageUri: string, t: TranslationFunction): string => {
  // Color scheme - easily customizable
  const statusColors = {
    good: '#4caf50',
    warning: '#ff9800',
    danger: '#f44336',
  };

  // Calculate summary statistics dynamically
  const summaryStats = {
    good: report.parameters.filter((p) => p.status === 'good').length,
    warning: report.parameters.filter((p) => p.status === 'warning').length,
    danger: report.parameters.filter((p) => p.status === 'danger').length,
  };

  // Separate good and problematic items for highlights section
  const goodItems = report.parameters.filter((item) => item.status === 'good');
  const badItems = report.parameters.filter((item) => item.status !== 'good');

  // Generate HTML for good items
  const goodHtml = goodItems.length
    ? `<ul>${goodItems
        .map(
          (item) =>
            `<li><strong>${item.label}:</strong> ${item.value}${item.description ? ` - ${item.description}` : ''}</li>`
        )
        .join('')}</ul>`
    : '<p>No positive highlights available.</p>';

  // Generate HTML for problematic items
  const badHtml = badItems.length
    ? `<ul>${badItems
        .map(
          (item) =>
            `<li><strong>${item.label}:</strong> ${item.value}${item.description ? ` - ${item.description}` : ''}</li>`
        )
        .join('')}</ul>`
    : '<p>No issues detected.</p>';

  // Generate detailed parameter cards dynamically
  const cardsHtml = report.parameters
    .map((item) => `
      <div class="parameter-card ${item.status}">
        <div class="card-header">
          <span class="card-icon">${item.icon}</span>
          <div class="card-title">${item.label}</div>
        </div>
        <div class="card-content">
          <div class="card-row">
            <span class="label">Value:</span>
            <span class="value">${item.value}</span>
          </div>
          ${item.description ? `<div class="card-row">
            <span class="label">Description:</span>
            <span class="value">${item.description}</span>
          </div>` : ''}
          ${item.severity !== undefined ? `<div class="card-row">
            <span class="label">Severity:</span>
            <span class="value">${item.severity}%</span>
          </div>
          <div class="severity-bar">
            <div class="severity-fill" style="width: ${item.severity}%"></div>
          </div>` : ''}
        </div>
      </div>
    `)
    .join('');

  // Extract date and time from timestamp
  const scanDate = report.scanDate || report.timestamp.split(',')[0]?.trim() || report.timestamp;
  const scanTime = report.scanTime || report.timestamp.split(',')[1]?.trim() || report.timestamp;

  // Main HTML template - structured for easy modification
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${t('scanCrop.cropAnalysisReport', 'Crop Analysis Report')}</title>
        <style>
          /* Base Styles */
          body {
            margin: 0;
            padding: 20px;
            font-family: 'Helvetica Neue', Arial, sans-serif;
            color: #1b5e20;
            background: #ffffff;
            line-height: 1.4;
          }

          /* Header Section */
          .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #2e7d32;
            padding-bottom: 20px;
          }

          .title {
            font-size: 32px;
            font-weight: bold;
            margin: 0 0 10px;
            color: #2e7d32;
          }

          .subtitle {
            font-size: 16px;
            margin: 0;
            color: #666;
          }

          /* Section Styles */
          .section {
            margin-bottom: 25px;
            page-break-inside: avoid;
          }

          .section-title {
            font-size: 20px;
            font-weight: bold;
            color: #2e7d32;
            margin-bottom: 15px;
            padding-left: 10px;
            border-left: 5px solid #2e7d32;
          }

          /* Two Column Layout */
          .two-column {
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
          }

          .column {
            flex: 1;
            min-width: 250px;
            background: #f8fdf9;
            border-radius: 12px;
            padding: 20px;
            border: 1px solid #e8f5e8;
          }

          .column-title {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 15px;
            color: #2e7d32;
          }

          /* Info Grid */
          .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
          }

          .info-item {
            background: #ffffff;
            border: 1px solid #d4edda;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
          }

          .info-label {
            font-size: 12px;
            color: #777;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
            display: block;
          }

          .info-value {
            font-size: 16px;
            font-weight: bold;
            color: #1b5e20;
          }

          /* Image Container */
          .image-container {
            text-align: center;
            margin: 20px 0;
          }

          .crop-image {
            max-width: 100%;
            height: auto;
            border-radius: 12px;
            border: 2px solid #d4edda;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          }

          .no-image {
            padding: 40px;
            color: #777;
            background: #f8fdf9;
            border-radius: 12px;
            border: 1px solid #d4edda;
          }

          /* Summary Statistics */
          .summary-stats {
            display: flex;
            justify-content: space-around;
            gap: 15px;
            margin: 20px 0;
          }

          .stat-item {
            flex: 1;
            background: #ffffff;
            border-radius: 12px;
            padding: 20px;
            text-align: center;
            border-left: 4px solid #2e7d32;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }

          .stat-number {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 5px;
          }

          .stat-good .stat-number { color: #4caf50; }
          .stat-warning .stat-number { color: #ff9800; }
          .stat-danger .stat-number { color: #f44336; }

          .stat-label {
            font-size: 14px;
            color: #666;
            font-weight: 500;
          }

          /* Highlights Section */
          .highlights {
            display: flex;
            gap: 20px;
          }

          .highlight-box {
            flex: 1;
            background: #ffffff;
            border-radius: 12px;
            padding: 20px;
            border: 2px solid #d4edda;
          }

          .highlight-good {
            border-color: #4caf50;
            background: #f1f8e9;
          }

          .highlight-bad {
            border-color: #f44336;
            background: #ffebee;
          }

          .highlight-title {
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 15px;
          }

          .highlight-good .highlight-title { color: #2e7d32; }
          .highlight-bad .highlight-title { color: #c62828; }

          /* Parameter Cards */
          .parameters-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 15px;
          }

          .parameter-card {
            background: #ffffff;
            border-radius: 12px;
            border-left: 5px solid #2e7d32;
            box-shadow: 0 3px 6px rgba(0,0,0,0.1);
            overflow: hidden;
          }

          .parameter-card.good { border-left-color: #4caf50; }
          .parameter-card.warning { border-left-color: #ff9800; }
          .parameter-card.danger { border-left-color: #f44336; }

          .card-header {
            background: #f8fdf9;
            padding: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .card-icon {
            font-size: 24px;
          }

          .card-title {
            font-size: 16px;
            font-weight: bold;
            color: #1b5e20;
          }

          .card-content {
            padding: 15px;
          }

          .card-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            font-size: 14px;
          }

          .card-row:last-child {
            margin-bottom: 0;
          }

          .label {
            font-weight: 500;
            color: #666;
          }

          .value {
            font-weight: bold;
            color: #1b5e20;
          }

          .severity-bar {
            height: 8px;
            background: #e0e0e0;
            border-radius: 4px;
            overflow: hidden;
            margin-top: 10px;
          }

          .severity-fill {
            height: 100%;
            background: #2e7d32;
            transition: width 0.3s ease;
          }

          .parameter-card.good .severity-fill { background: #4caf50; }
          .parameter-card.warning .severity-fill { background: #ff9800; }
          .parameter-card.danger .severity-fill { background: #f44336; }

          /* Footer */
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            text-align: center;
            font-size: 12px;
            color: #666;
          }

          /* Status Badge */
          .status-badge {
            display: inline-block;
            padding: 8px 16px;
            border-radius: 20px;
            color: #ffffff;
            font-weight: bold;
            font-size: 14px;
          }

          .status-Healthy { background: #4caf50; }
          .status-Fair { background: #ff9800; }
          .status-Poor { background: #f44336; }

          /* Lists */
          ul {
            padding-left: 20px;
            margin: 0;
          }

          li {
            margin-bottom: 8px;
            font-size: 14px;
            line-height: 1.5;
          }

          /* Page breaks */
          .page-break {
            page-break-before: always;
          }

          /* Responsive adjustments for PDF */
          @media print {
            body { padding: 15px; }
            .two-column { flex-direction: column; }
            .summary-stats { flex-direction: column; }
          }
        </style>
      </head>
      <body>
        <!-- Header -->
        <div class="header">
          <h1 class="title">${t('scanCrop.appName', 'FISD Crop Analysis Report')}</h1>
          <p class="subtitle">${t('scanCrop.reportGenerated', 'Generated on')} ${report.timestamp}</p>
        </div>

        <!-- Scan Overview Section -->
        <div class="section">
          <div class="section-title">${t('scanCrop.scanOverview', 'Scan Overview')}</div>
          <div class="two-column">
            <div class="column">
              <div class="column-title">${t('scanCrop.scannedCropImage', 'Crop Image')}</div>
              <div class="image-container">
                ${imageUri ? `<img src="${imageUri}" alt="Crop image" class="crop-image" />` : `<div class="no-image">${t('scanCrop.noImageProvided', 'No image provided')}</div>`}
              </div>
            </div>
            <div class="column">
              <div class="column-title">${t('scanCrop.scanOverview', 'Scan Details')}</div>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">${t('scanCrop.farmerName', 'Farmer Name')}</span>
                  <span class="info-value">${report.farmerName || t('scanCrop.unknownFarmer', 'Unknown Farmer')}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">${t('scanCrop.scanDate', 'Scan Date')}</span>
                  <span class="info-value">${scanDate}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">${t('scanCrop.scanTime', 'Scan Time')}</span>
                  <span class="info-value">${scanTime}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">${t('scanCrop.cropStatus', 'Overall Health')}</span>
                  <span class="info-value"><span class="status-badge status-${report.overallHealth}">${t(`scanCrop.${report.overallHealth.toLowerCase()}`, report.overallHealth)}</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Analysis Summary Section -->
        <div class="section">
          <div class="section-title">${t('scanCrop.analysisSummary', 'Analysis Summary')}</div>
          <div class="summary-stats">
            <div class="stat-item stat-good">
              <div class="stat-number">${summaryStats.good}</div>
              <div class="stat-label">${t('scanCrop.good', 'Good')}</div>
            </div>
            <div class="stat-item stat-warning">
              <div class="stat-number">${summaryStats.warning}</div>
              <div class="stat-label">${t('scanCrop.warning', 'Warning')}</div>
            </div>
            <div class="stat-item stat-danger">
              <div class="stat-number">${summaryStats.danger}</div>
              <div class="stat-label">${t('scanCrop.critical', 'Critical')}</div>
            </div>
          </div>
        </div>

        <!-- Highlights Section -->
        <div class="section">
          <div class="section-title">${t('scanCrop.keyHighlights', 'Key Highlights')}</div>
          <div class="highlights">
            <div class="highlight-box highlight-good">
              <div class="highlight-title">${t('scanCrop.positiveAspects', 'Positive Aspects')}</div>
              ${goodHtml}
            </div>
            <div class="highlight-box highlight-bad">
              <div class="highlight-title">${t('scanCrop.areasOfConcern', 'Areas of Concern')}</div>
              ${badHtml}
            </div>
          </div>
        </div>

        <!-- Detailed Parameters Section -->
        <div class="section">
          <div class="section-title">${t('scanCrop.detailedParameterAnalysis', 'Detailed Parameter Analysis')}</div>
          <div class="parameters-grid">
            ${cardsHtml}
          </div>
        </div>

        <!-- Footer -->
        <div class="footer">
          <div><strong>${t('scanCrop.appName', 'FISD - Farmer Information & Support Dashboard')}</strong></div>
          <div>${t('scanCrop.reportPurpose', 'Report generated for agricultural decision-making support')}</div>
          <div>${t('scanCrop.supportContact', 'For questions or support, contact: support@fisd.app')}</div>
        </div>
      </body>
    </html>
  `;
};

/**
 * Generates and downloads a PDF report for crop analysis.
 * This function is reusable and can be called from any component.
 * 
 * @param report - The crop analysis report data
 * @param imageUri - URI of the crop image (optional)
 * @param t - Translation function for multilanguage support
 * @param fileName - Custom filename for the PDF (default: 'crop-analysis-report.pdf')
 * @returns Promise<string> - The URI of the generated PDF file
 */
export const generateCropAnalysisPDF = async (
  report: CropAnalysisReport,
  imageUri: string = '',
  t: TranslationFunction,
  fileName: string = 'crop-analysis-report.pdf'
): Promise<string> => {
  try {
    // Generate HTML content
    const htmlContent = createReportHtml(report, imageUri, t);

    // Create PDF from HTML
    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      width: 612, // Letter width in points (8.5 inches)
      height: 792, // Letter height in points (11 inches)
    });

    // Move to documents directory with custom filename
    const targetUri = FileSystem.Paths.join(FileSystem.Paths.document, fileName);
    await FileSystem.deleteAsync(targetUri, { idempotent: true });
    await FileSystem.copyAsync({ from: uri, to: targetUri });

    return targetUri;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF report');
  }
};

/**
 * Generates and shares a PDF report for crop analysis.
 * This is a convenience function that combines generation and sharing.
 * 
 * @param report - The crop analysis report data
 * @param imageUri - URI of the crop image (optional)
 * @param t - Translation function for multilanguage support
 * @param fileName - Custom filename for the PDF (default: 'crop-analysis-report.pdf')
 */
export const generateAndShareCropAnalysisPDF = async (
  report: CropAnalysisReport,
  imageUri: string = '',
  t: TranslationFunction,
  fileName: string = 'crop-analysis-report.pdf'
): Promise<void> => {
  try {
    const pdfUri = await generateCropAnalysisPDF(report, imageUri, t, fileName);

    // Share the PDF
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(pdfUri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share FISD Crop Analysis Report',
        UTI: 'com.adobe.pdf',
      });
    } else {
      Alert.alert('PDF Saved', `Report saved as ${fileName}`);
    }
  } catch (error) {
    console.error('Error generating or sharing PDF:', error);
    Alert.alert('Error', 'Could not generate or share the report PDF. Please try again.');
  }
};