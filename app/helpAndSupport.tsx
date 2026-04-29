import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
  TextInput,
  Dimensions,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAlertModal } from '@/components/ui/AlertModalProvider';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import BackCTA from '@/components/ui/BackCTA';
import { apiGetSupportOverview, apiSubmitSupportRequest } from '@/services/api';
import { useToast } from '@/components/ui/ToastProvider';

const { width } = Dimensions.get('window');

const HelpAndSupportScreen = () => {
  const router = useRouter();
  const { t } = useLocalization();
  const { showAlert } = useAlertModal();
  const { showToast } = useToast();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [supportModalVisible, setSupportModalVisible] = useState(false);
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportLoading, setSupportLoading] = useState(false);
  const [supportOverview, setSupportOverview] = useState<any | null>(null);

  const handleSupportRequestSubmit = async () => {
    if (!supportSubject.trim() || !supportMessage.trim()) {
      showToast('Please enter a subject and message.', 'error');
      return;
    }

    try {
      setSupportLoading(true);
      await apiSubmitSupportRequest({
        subject: supportSubject.trim(),
        message: supportMessage.trim(),
      });
      showToast('Support request submitted. Our team will respond soon.', 'success');
      setSupportSubject('');
      setSupportMessage('');
      setSupportModalVisible(false);
    } catch (error: any) {
      console.warn('Support request submit failed', error);
      showAlert(
        'Unable to submit request',
        error?.message || 'Please try again later.',
        'error'
      );
    } finally {
      setSupportLoading(false);
    }
  };

  useEffect(() => {
    const loadSupportOverview = async () => {
      try {
        const { support } = await apiGetSupportOverview();
        setSupportOverview(support);
      } catch (error: any) {
        console.warn('Support overview load failed', error);
      }
    };
    loadSupportOverview();
  }, []);

  const faqItems = [
    {
      id: 1,
      question: t('helpAndSupport.faq.q1'),
      answer: t('helpAndSupport.faq.a1'),
      icon: 'leaf',
    },
    {
      id: 2,
      question: t('helpAndSupport.faq.q2'),
      answer: t('helpAndSupport.faq.a2'),
      icon: 'water',
    },
    {
      id: 3,
      question: t('helpAndSupport.faq.q3'),
      answer: t('helpAndSupport.faq.a3'),
      icon: 'bug',
    },
    {
      id: 4,
      question: t('helpAndSupport.faq.q4'),
      answer: t('helpAndSupport.faq.a4'),
      icon: 'cloud',
    },
    {
      id: 5,
      question: t('helpAndSupport.faq.q5'),
      answer: t('helpAndSupport.faq.a5'),
      icon: 'pricetag',
    },
    {
      id: 6,
      question: t('helpAndSupport.faq.q6'),
      answer: t('helpAndSupport.faq.a6'),
      icon: 'camera',
    },
  ];

  const contactMethods = [
    {
      id: 1,
      title: t('helpAndSupport.contact.phone'),
      value: '+91 9876543210',
      icon: 'call',
      color: Colors.primary,
      action: () => Linking.openURL('tel:+919876543210'),
    },
    {
      id: 2,
      title: t('helpAndSupport.contact.email'),
      value: 'support@fdis.app',
      icon: 'mail',
      color: Colors.secondary,
      action: () => Linking.openURL('mailto:support@fdis.app'),
    },
    {
      id: 3,
      title: t('helpAndSupport.contact.whatsapp'),
      value: t('helpAndSupport.contact.chatNow'),
      icon: 'logo-whatsapp',
      color: '#25D366',
      action: () => Linking.openURL('https://wa.me/919876543210'),
    },
  ];

  const resources = [
    {
      id: 1,
      title: t('helpAndSupport.resources.videoTutorials'),
      description: t('helpAndSupport.resources.videoTutorialsDesc'),
      icon: 'play-circle',
      color: Colors.primary,
      action: () => {
        showAlert(t('helpAndSupport.resources.videoTutorials'), 'Video tutorials will open in your browser', 'info');
        // Linking.openURL('https://youtube.com/fdis-tutorials');
      },
    },
    {
      id: 2,
      title: t('helpAndSupport.resources.farmingGuides'),
      description: t('helpAndSupport.resources.farmingGuidesDesc'),
      icon: 'book',
      color: Colors.earth,
      action: () => {
        showAlert(t('helpAndSupport.resources.farmingGuides'), 'Farming guides will open', 'info');
      },
    },
    {
      id: 3,
      title: t('helpAndSupport.resources.community'),
      description: t('helpAndSupport.resources.communityDesc'),
      icon: 'people',
      color: Colors.secondary,
      action: () => {
        showAlert(t('helpAndSupport.resources.community'), 'Community forum will open', 'info');
      },
    },
    {
      id: 4,
      title: t('helpAndSupport.resources.expertAdvice'),
      description: t('helpAndSupport.resources.expertAdviceDesc'),
      icon: 'chatbubbles',
      color: Colors.primary,
      action: () => {
        showAlert(t('helpAndSupport.resources.expertAdvice'), 'Expert advice is coming soon', 'info');
      },
    },
  ];

  const displayedResources = supportOverview?.resources?.map((resource: any, index: number) => ({
    id: resource.id ?? index,
    title: resource.title,
    description: resource.description,
    icon: resource.icon || 'book',
    color: resource.color || Colors.primary,
    action: () => showAlert(resource.title, resource.description, 'info'),
  })) ?? resources;

  const troubleshooting = [
    {
      id: 1,
      issue: t('helpAndSupport.troubleshooting.issue1'),
      solution: t('helpAndSupport.troubleshooting.solution1'),
      icon: 'camera',
    },
    {
      id: 2,
      issue: t('helpAndSupport.troubleshooting.issue2'),
      solution: t('helpAndSupport.troubleshooting.solution2'),
      icon: 'location',
    },
    {
      id: 3,
      issue: t('helpAndSupport.troubleshooting.issue3'),
      solution: t('helpAndSupport.troubleshooting.solution3'),
      icon: 'notifications',
    },
    {
      id: 4,
      issue: t('helpAndSupport.troubleshooting.issue4'),
      solution: t('helpAndSupport.troubleshooting.solution4'),
      icon: 'bug',
    },
  ];

  const importantNotes = [
    {
      id: 1,
      title: t('helpAndSupport.notes.note1Title'),
      description: t('helpAndSupport.notes.note1Desc'),
      icon: 'warning',
      color: '#FF9800',
    },
    {
      id: 2,
      title: t('helpAndSupport.notes.note2Title'),
      description: t('helpAndSupport.notes.note2Desc'),
      icon: 'checkmark-circle',
      color: Colors.primary,
    },
    {
      id: 3,
      title: t('helpAndSupport.notes.note3Title'),
      description: t('helpAndSupport.notes.note3Desc'),
      icon: 'information-circle',
      color: Colors.sky,
    },
  ];

  const tips = [
    {
      id: 1,
      title: t('helpAndSupport.tips.tip1Title'),
      description: t('helpAndSupport.tips.tip1Desc'),
      icon: 'bulb',
    },
    {
      id: 2,
      title: t('helpAndSupport.tips.tip2Title'),
      description: t('helpAndSupport.tips.tip2Desc'),
      icon: 'checkmark-done',
    },
    {
      id: 3,
      title: t('helpAndSupport.tips.tip3Title'),
      description: t('helpAndSupport.tips.tip3Desc'),
      icon: 'analytics',
    },
  ];

  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const handleResourceAction = (action: () => void) => {
    action();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <BackCTA title={t('helpAndSupport.title')} onPress={() => router.back()} />

        {/* Quick Stats */}
        <View style={styles.quickStatsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="help-circle" size={32} color={Colors.primary} />
            <Text style={styles.statValue}>24/7</Text>
            <Text style={styles.statLabel}>{t('helpAndSupport.support')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="language" size={32} color={Colors.secondary} />
            <Text style={styles.statValue}>4</Text>
            <Text style={styles.statLabel}>{t('helpAndSupport.languages')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="people" size={32} color={Colors.earth} />
            <Text style={styles.statValue}>50K+</Text>
            <Text style={styles.statLabel}>{t('helpAndSupport.farmers')}</Text>
          </View>
        </View>

        {/* Important Notes Section */}
        <Text style={styles.sectionTitle}>
          {t('helpAndSupport.importantNotes')} ⚠️
        </Text>
        {importantNotes.map((note) => (
          <View key={note.id} style={styles.noteCard}>
            <View style={[styles.noteIcon, { backgroundColor: `${note.color}15` }]}>
              <Ionicons name={note.icon as any} size={24} color={note.color} />
            </View>
            <View style={styles.noteContent}>
              <Text style={styles.noteTitle}>{note.title}</Text>
              <Text style={styles.noteText}>{note.description}</Text>
            </View>
          </View>
        ))}

        {/* Contact Methods Section */}
        <Text style={styles.sectionTitle}>
          {t('helpAndSupport.contactUs')} 📞
        </Text>
        {contactMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={styles.contactCard}
            onPress={method.action}
            activeOpacity={0.7}
          >
            <View style={[styles.contactIcon, { backgroundColor: `${method.color}15` }]}>
              <Ionicons name={method.icon as any} size={24} color={method.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.contactTitle}>{method.title}</Text>
              <Text style={styles.contactValue}>{method.value}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.supportButton}
          onPress={() => setSupportModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="help-circle" size={20} color="#fff" style={{ marginRight: 10 }} />
          <Text style={styles.supportButtonText}>Submit Support Request</Text>
        </TouchableOpacity>

        {/* Resources Section */}
        <Text style={styles.sectionTitle}>
          {t('helpAndSupport.resources.title')} 📚
        </Text>
        {displayedResources.map((resource: any) => (
          <TouchableOpacity
            key={resource.id}
            style={styles.resourceCard}
            onPress={resource.action}
            activeOpacity={0.7}
          >
            <View style={[styles.resourceIcon, { backgroundColor: `${resource.color}15` }]}>
              <Ionicons name={resource.icon as any} size={28} color={resource.color} />
            </View>
            <View style={styles.resourceContent}>
              <Text style={styles.resourceTitle}>{resource.title}</Text>
              <Text style={styles.resourceDesc}>{resource.description}</Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color={resource.color} />
          </TouchableOpacity>
        ))}

        {/* Tips Section */}
        <Text style={styles.sectionTitle}>
          {t('helpAndSupport.tips.title')} 💡
        </Text>
        {tips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Ionicons name={tip.icon as any} size={24} color={Colors.primary} />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipText}>{tip.description}</Text>
            </View>
          </View>
        ))}

        {/* Troubleshooting Section */}
        <Text style={styles.sectionTitle}>
          {t('helpAndSupport.troubleshootingTitle')} 🔧
        </Text>
        <View style={styles.troubleshootingContainer}>
          {troubleshooting.map((item) => (
            <View key={item.id} style={styles.troubleItem}>
              <View style={styles.troubleIconCircle}>
                <Ionicons name={item.icon as any} size={20} color={Colors.primary} />
              </View>
              <View style={styles.troubleContent}>
                <Text style={styles.troubleIssue}>{item.issue}</Text>
                <Text style={styles.troubleSolution}>{item.solution}</Text>
              </View>
            </View>
          ))}
        </View>

        <Modal
          visible={supportModalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setSupportModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Submit Support Request</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Subject"
                value={supportSubject}
                onChangeText={setSupportSubject}
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.modalInput, styles.modalTextarea]}
                placeholder="Describe your issue or question"
                value={supportMessage}
                onChangeText={setSupportMessage}
                placeholderTextColor="#999"
                multiline
                numberOfLines={4}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalCancelButton]}
                  onPress={() => setSupportModalVisible(false)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.modalButtonText, styles.modalCancelButtonText]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalSubmitButton]}
                  onPress={handleSupportRequestSubmit}
                  activeOpacity={0.8}
                  disabled={supportLoading}
                >
                  <Text style={styles.modalButtonText}>
                    {supportLoading ? 'Sending...' : 'Send Request'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* FAQ Section */}
        <Text style={styles.sectionTitle}>
          {t('helpAndSupport.faqTitle')} ❓
        </Text>
        <View style={styles.faqContainer}>
          {faqItems.map((item) => (
            <View key={item.id} style={styles.faqItem}>
              <TouchableOpacity
                style={styles.faqQuestion}
                onPress={() => toggleFaq(item.id)}
                activeOpacity={0.7}
              >
                <View style={styles.faqIconCircle}>
                  <Ionicons name={item.icon as any} size={20} color={Colors.primary} />
                </View>
                <Text style={styles.faqQuestionText}>{item.question}</Text>
                <Ionicons
                  name={expandedFaq === item.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color="#999"
                />
              </TouchableOpacity>
              {expandedFaq === item.id && (
                <View style={styles.faqAnswer}>
                  <Text style={styles.faqAnswerText}>{item.answer}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Feedback Section */}
        <View style={styles.feedbackCard}>
          <Ionicons name="star" size={32} color={Colors.primary} />
          <Text style={styles.feedbackTitle}>{t('helpAndSupport.feedback.title')}</Text>
          <Text style={styles.feedbackText}>{t('helpAndSupport.feedback.desc')}</Text>
          <TouchableOpacity
            style={styles.feedbackButton}
            onPress={() =>
              Linking.openURL('mailto:feedback@fdis.app?subject=App%20Feedback')
            }
          >
            <Text style={styles.feedbackButtonText}>{t('helpAndSupport.feedback.send')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpAndSupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
    flex: 1,
    textAlign: 'center',
  },

  // Quick Stats
  quickStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 10,
    color: '#888',
    marginTop: 4,
    textAlign: 'center',
  },

  // Section Title
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 12,
    marginTop: 24,
  },

  // Important Notes
  noteCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  noteIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  noteContent: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  noteText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },

  // Contact Methods
  contactCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  contactIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 13,
    color: '#888',
  },

  // Resources
  resourceCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resourceContent: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  resourceDesc: {
    fontSize: 12,
    color: '#888',
  },

  // Tips
  tipCard: {
    flexDirection: 'row',
    backgroundColor: Colors.primary + '10',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  tipIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },

  // Troubleshooting
  troubleshootingContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 12,
  },
  troubleItem: {
    flexDirection: 'row',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'flex-start',
  },
  troubleIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  troubleContent: {
    flex: 1,
  },
  troubleIssue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 6,
  },
  troubleSolution: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },

  // FAQ
  faqContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 12,
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  faqQuestion: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'center',
  },
  faqIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  faqQuestionText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    flex: 1,
  },
  faqAnswer: {
    backgroundColor: '#f9f9f9',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  faqAnswerText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
    marginLeft: 48,
  },

  // Feedback
  feedbackCard: {
    backgroundColor: Colors.primary + '15',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 12,
    marginBottom: 6,
  },
  feedbackText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 18,
  },
  feedbackButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  feedbackButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  supportButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 16,
  },
  modalInput: {
    backgroundColor: '#f5f7fb',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  modalTextarea: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  modalCancelButton: {
    backgroundColor: '#e5e7eb',
  },
  modalSubmitButton: {
    backgroundColor: Colors.primary,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  modalCancelButtonText: {
    color: Colors.primary,
  },

  footerSpace: {
    height: 20,
  },
});
