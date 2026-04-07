import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

const { width } = Dimensions.get('window');

export default function AboutFISD() {
  const features = [
    {
      id: 1,
      icon: 'camera',
      title: 'Crop Scanning',
      description: 'Instantly detect crop diseases and pest issues using AI',
      color: Colors.primary,
    },
    {
      id: 2,
      icon: 'water',
      title: 'Smart Irrigation',
      description: 'Get perfect watering schedules based on weather & soil',
      color: Colors.sky,
    },
    {
      id: 3,
      icon: 'trending-up',
      title: 'Market Prices',
      description: 'Real-time crop prices from mandis across India',
      color: Colors.accent,
    },
    {
      id: 4,
      icon: 'cloud-download',
      title: 'Weather Alerts',
      description: 'Get warnings before rain, hail, or extreme weather',
      color: Colors.secondary,
    },
    {
      id: 5,
      icon: 'leaf',
      title: 'Pest Management',
      description: 'Smart pest alerts & organic prevention techniques',
      color: Colors.earth,
    },
    {
      id: 6,
      icon: 'bar-chart',
      title: 'Farm Analytics',
      description: 'Track yield, expenses & profits with detailed reports',
      color: Colors.primary,
    },
  ];

  const benefits = [
    {
      emoji: '🌾',
      title: 'Increased Yield',
      description: '20-30% better harvest with timely interventions',
    },
    {
      emoji: '💰',
      title: 'Better Returns',
      description: 'Sell at peak prices, reduce losses & middlemen',
    },
    {
      emoji: '⏰',
      title: 'Save Time',
      description: 'Automate monitoring, get alerts instantly',
    },
    {
      emoji: '📚',
      title: 'Learn & Grow',
      description: 'Access farming tips from agricultural experts',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.headerEmoji}>🌾</Text>
          <Text style={styles.title}>FDIS</Text>
          <Text style={styles.subtitle}>Farmer's Digital Intelligence System</Text>
          <Text style={styles.tagline}>
            Smart farming made simple. Maximize yield, minimize losses.
          </Text>
        </View>

        {/* Hero Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>50K+</Text>
            <Text style={styles.statLabel}>Active Farmers</Text>
          </View>
          <View style={[styles.stat, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#e0e0e0' }]}>
            <Text style={styles.statNumber}>15+</Text>
            <Text style={styles.statLabel}>States Covered</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>92%</Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </View>
        </View>

        {/* Main Features Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ What You Can Do</Text>
          <View style={styles.featuresGrid}>
            {features.map((feature) => (
              <View key={feature.id} style={styles.featureCard}>
                <View style={[styles.featureIcon, { backgroundColor: feature.color }]}>
                  <Ionicons name={feature.icon as any} size={28} color="#fff" />
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Benefits Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ Why Farmers Love FDIS</Text>
          <View style={styles.benefitsContainer}>
            {benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitCard}>
                <Text style={styles.benefitEmoji}>{benefit.emoji}</Text>
                <View>
                  <Text style={styles.benefitTitle}>{benefit.title}</Text>
                  <Text style={styles.benefitDescription}>{benefit.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Featured Testimonial */}
        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "Using FDIS, I increased my wheat yield by 28% this season. The crop scanning helped me catch pest issues early!"
          </Text>
          <View style={styles.farmerInfo}>
            <View style={styles.farmerAvatar}>
              <Ionicons name="person-circle" size={40} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.farmerName}>Rajesh Kumar</Text>
              <Text style={styles.farmerDetails}>Haryana • Wheat Farmer • 12 yrs</Text>
            </View>
          </View>
        </View>

        {/* How It Works */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 Get Started in 3 Steps</Text>
          <View style={styles.stepsContainer}>
            <View style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Sign Up</Text>
                <Text style={styles.stepDescription}>Create account with your phone & basic farm info</Text>
              </View>
            </View>

            <View style={styles.stepConnector} />

            <View style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Add Your Crops</Text>
                <Text style={styles.stepDescription}>Tell us what you grow and land size</Text>
              </View>
            </View>

            <View style={styles.stepConnector} />

            <View style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Start Farming Smart</Text>
                <Text style={styles.stepDescription}>Get daily insights and alerts</Text>
              </View>
            </View>
          </View>
        </View>

        {/* CTA Buttons */}
        <View style={styles.ctaSection}>
          <Link href="/login" asChild>
            <TouchableOpacity style={styles.loginButton}>
              <Text style={styles.loginButtonText}>🔑 Login</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/signup" asChild>
            <TouchableOpacity style={styles.signupButton}>
              <Ionicons name="person-add" size={20} color="#fff" />
              <Text style={styles.signupButtonText}>Create Account</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoBox}>
            <Ionicons name="lock-closed" size={24} color={Colors.primary} />
            <Text style={styles.infoTitle}>100% Secure</Text>
            <Text style={styles.infoText}>Your data is encrypted and safe</Text>
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="call" size={24} color={Colors.primary} />
            <Text style={styles.infoTitle}>24/7 Support</Text>
            <Text style={styles.infoText}>Help available in your language</Text>
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="cloud-done" size={24} color={Colors.primary} />
            <Text style={styles.infoTitle}>Offline Ready</Text>
            <Text style={styles.infoText}>Works on slow internet too</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Join thousands of farmers revolutionizing agriculture with technology
          </Text>
          <Text style={styles.footerSmall}>• Privacy Policy • Terms of Service •</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },

  scrollContent: {
    paddingBottom: 40,
  },

  // Header
  headerSection: {
    backgroundColor: '#fff',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  headerEmoji: {
    fontSize: 60,
    marginBottom: 12,
  },

  title: {
    fontSize: 44,
    fontWeight: '900',
    color: Colors.primary,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.secondary,
    marginBottom: 8,
  },

  tagline: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 24,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  stat: {
    alignItems: 'center',
    flex: 1,
  },

  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 6,
  },

  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },

  // Section
  section: {
    paddingHorizontal: 20,
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 16,
  },

  // Features Grid
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  featureCard: {
    width: (width - 52) / 2,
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

  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  featureTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 6,
    textAlign: 'center',
  },

  featureDescription: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    lineHeight: 15,
  },

  // Benefits
  benefitsContainer: {
    gap: 12,
  },

  benefitCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  benefitEmoji: {
    fontSize: 28,
    marginRight: 12,
  },

  benefitTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },

  benefitDescription: {
    fontSize: 11,
    color: '#666',
    lineHeight: 16,
  },

  // Testimonial
  testimonialCard: {
    marginHorizontal: 20,
    marginTop: 28,
    backgroundColor: '#e8f5e9',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },

  testimonialText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 12,
  },

  farmerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  farmerAvatar: {
    marginRight: 12,
  },

  farmerName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  farmerDetails: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },

  // Steps
  stepsContainer: {
    gap: 8,
  },

  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  stepNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },

  stepContent: {
    flex: 1,
  },

  stepTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },

  stepDescription: {
    fontSize: 11,
    color: '#666',
    lineHeight: 16,
  },

  stepConnector: {
    width: 2,
    height: 16,
    backgroundColor: Colors.secondary,
    marginLeft: 20,
    marginVertical: -4,
  },

  // CTA
  ctaSection: {
    paddingHorizontal: 20,
    marginTop: 32,
    gap: 12,
  },

  loginButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  signupButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  signupButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },

  // Info Boxes
  infoSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 28,
    gap: 10,
  },

  infoBox: {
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

  infoTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 8,
    marginBottom: 4,
  },

  infoText: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    lineHeight: 14,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 24,
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },

  footerText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 12,
  },

  footerSmall: {
    fontSize: 11,
    color: '#aaa',
  },
});

