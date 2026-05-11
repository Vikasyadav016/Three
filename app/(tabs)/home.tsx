import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';
import { useAuth } from '@/contexts/AuthContext';
import { getWeather } from '@/hooks/useWeather';

const HomeScreen = () => {
  const router = useRouter();
  const { t } = useLocalization();
  const { user, logout } = useAuth();
  const [farmerName, setFarmerName] = useState(user?.name || 'Farmer');
  const [weather, setWeather] = useState({
    temperature: 28,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12,
  });
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [crops, setCrops] = useState(() => {
    if (user?.crops?.length) {
      return user.crops.map((crop: string, index: number) => ({
        id: `crop-${index}`,
        name: crop,
        status: 'Healthy',
        daysToHarvest: 20 + index * 10,
      }));
    }

    return [
      { id: 1, name: '🌾 Wheat', status: 'Healthy', daysToHarvest: 25 },
      { id: 2, name: '🌽 Maize', status: 'Needs Water', daysToHarvest: 35 },
      { id: 3, name: '🧵 Cotton', status: 'Pest Alert', daysToHarvest: 45 },
    ];
  });

  useEffect(() => {
    if (user?.name) {
      setFarmerName(user.name);
    }

    if (user?.crops?.length) {
      setCrops(user.crops.map((crop: string, index: number) => ({
        id: `crop-${index}`,
        name: crop,
        status: 'Healthy',
        daysToHarvest: 20 + index * 10,
      })));
    }
  }, [user]);

  useEffect(() => {
    const loadWeather = async () => {
      setWeatherLoading(true);
      setWeatherError(null);

      try {
        const data:any = await getWeather();
        setWeather({
          temperature: data.temperature,
          condition: data.condition,
          humidity: data.humidity,
          windSpeed: data.windSpeed,
        });
      } catch (error) {
        console.error('Weather fetch failed', error);
        setWeatherError('Unable to load weather data');
      } finally {
        setWeatherLoading(false);
      }
    };

    loadWeather();
  }, []);

  const quickActions = [
    { id: 1, icon: 'camera', label: 'Scan Crop', color: Colors.primary, route: '/ScanCrop' },
    { id: 2, icon: 'water-outline', label: 'Irrigation', color: Colors.sky, route: '/irrigation' },
    { id: 3, icon: 'leaf', label: 'Pest Alert', color: Colors.accent, route: '/pest' },
    { id: 4, icon: 'analytics', label: 'Analytics', color: Colors.earth, route: '/analytics' },
  ];


  const handleQuickAction = (route: any) => {
    console.log(`Navigating to ${route}`);
    router.navigate(route);
    // Alert.alert('Feature', `Navigating to ${route}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>🙏 {t('home.welcomeBack')}</Text>
            <Text style={styles.farmerName}>{farmerName}</Text>
          </View>
          <View style={styles.headerRight}>

            <TouchableOpacity style={styles.iconButton} onPress={() => router.navigate('/notificationScreen')}>
              <Ionicons name="notifications-outline" color="#fff" size={20} />

              {/* Badge */}
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
              <Ionicons name="log-out" color="#fff" size={20} />
            </TouchableOpacity>

          </View>
        </View>

        {/* Weather Card */}
        <View style={styles.weatherCard}>
          <View style={styles.weatherHeader}>
            <Text style={styles.weatherTitle}>{t('home.todayWeather')}</Text>
            <Ionicons name="cloud-outline" size={24} color={Colors.primary} />
          </View>

          <View style={styles.weatherContent}>
            <View style={styles.tempSection}>
              <Text style={styles.temperature}>{weather.temperature}°C</Text>
              <Text style={styles.condition}>
                {weatherLoading ? 'Loading...' : weatherError ? weatherError : weather.condition}
              </Text>
            </View>

            <View style={styles.weatherDetails}>
              <View style={styles.weatherDetail}>
                <Ionicons name="water" color={Colors.sky} size={18} />
                <Text style={styles.detailText}>
                  {weatherLoading ? '...' : `${weather.humidity}% ${t('home.humidity')}`}
                </Text>
              </View>
              <View style={styles.weatherDetail}>
                <Ionicons name="speedometer-outline" color={Colors.secondary} size={18} />
                <Text style={styles.detailText}>
                  {weatherLoading ? '...' : `${weather.windSpeed} km/h ${t('home.wind')}`}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Crop Status Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📊 {t('home.yourCrops')}</Text>
            <TouchableOpacity onPress={() => router.navigate('/all-crops')}>
              <Text style={styles.viewAll}>{t('home.viewAll')}</Text>
            </TouchableOpacity>
          </View>

          {crops.map((crop) => (
            <View key={crop.id} style={styles.cropCard}>
              <View style={styles.cropInfo}>
                <Text style={styles.cropName}>{crop.name}</Text>
                <Text style={[
                  styles.cropStatus,
                  {
                    color: crop.status === 'Healthy' ? Colors.primary : Colors.accent,
                  }
                ]}>
                  {crop.status}
                </Text>
              </View>
              <View style={styles.harvestBadge}>
                <Text style={styles.harvestText}>{crop.daysToHarvest}d</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>⚡ {t('home.quickActions')}</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.actionCard, { borderTopColor: action.color }]}
                onPress={() => handleQuickAction(action.route)}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon as any} color="#fff" size={24} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
                {action.label === 'Scan Crop' && (
                  <TouchableOpacity style={styles.allScanBadge} onPress={() => router.navigate('/all-scans')}>
                    <Text style={styles.allScanBadgeText}>All Scan</Text>
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Alerts/Tips */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>⚠️ {t('home.alerts')}</Text>
          <View style={styles.alertCard}>
            <View style={styles.alertIconContainer}>
              <Ionicons name="alert-circle" color="#fff" size={24} />
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>{t('home.waterYourMaize')}</Text>
              <Text style={styles.alertDescription}>
                Your maize crop needs water. Next irrigation recommended today.
              </Text>
            </View>
          </View>

          <View style={[styles.alertCard, { borderLeftColor: Colors.accent }]}>
            <View style={[styles.alertIconContainer, { backgroundColor: Colors.accent }]}>
              <Ionicons name="bug" color="#fff" size={24} />
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>{t('home.pestDetectedCotton')}</Text>
              <Text style={styles.alertDescription}>
                Minor pest activity detected. Apply preventive measures.
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Footer */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>{t('home.acres')}</Text>
          </View>
          <View style={[styles.statBox, { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#e0e0e0' }]}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>{t('home.crops')}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>{t('home.healthy')}</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fdf8',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10, // if RN version doesn't support, use marginLeft below
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    position: 'relative',
  },

  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#eb8c87', // red badge
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  greeting: {
    fontSize: 14,
    color: Colors.secondary,
    marginBottom: 4,
  },

  farmerName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  // Weather Card
  weatherCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    borderLeftWidth: 4,
    borderLeftColor: Colors.sky,
  },

  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  weatherTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },

  weatherContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  tempSection: {
    flex: 1,
  },

  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  condition: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  weatherDetails: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  weatherDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  detailText: {
    fontSize: 12,
    color: '#555',
    marginLeft: 6,
  },

  // Section Container
  sectionContainer: {
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 14,
  },

  viewAll: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
  },

  // Crop Card
  cropCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  cropInfo: {
    flex: 1,
  },

  cropName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },

  cropStatus: {
    fontSize: 12,
    fontWeight: '500',
  },

  harvestBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  harvestText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Quick Actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderTopWidth: 3,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    position: 'relative',
  },

  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },

  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
  },

  allScanBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: Colors.accent,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  allScanBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Alerts
  alertCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: Colors.earth,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  alertIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.earth,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  alertContent: {
    flex: 1,
  },

  alertTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },

  alertDescription: {
    fontSize: 11,
    color: '#666',
    lineHeight: 16,
  },

  // Stats
  statsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  statBox: {
    alignItems: 'center',
    flex: 1,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 11,
    color: '#888',
    fontWeight: '500',
  },
});
