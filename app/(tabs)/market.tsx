import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useLocalization } from '@/localization/LocalizationProvider';

const MarketScreen = () => {
  const { t } = useLocalization();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const cropPrices = [
    {
      id: 1,
      name: '🌾 Wheat',
      currentPrice: 2200,
      prevPrice: 2150,
      change: 2.3,
      unit: 'per quintal',
      trend: 'up',
      demand: 'High',
      bestMarket: 'Delhi Mandi',
    },
    {
      id: 2,
      name: '🌽 Maize',
      currentPrice: 2050,
      prevPrice: 2100,
      change: -2.4,
      unit: 'per quintal',
      trend: 'down',
      demand: 'Medium',
      bestMarket: 'Indore Mandi',
    },
    {
      id: 3,
      name: '🧵 Cotton',
      currentPrice: 6800,
      prevPrice: 6500,
      change: 4.6,
      unit: 'per quintal',
      trend: 'up',
      demand: 'High',
      bestMarket: 'Chennai Mandi',
    },
    {
      id: 4,
      name: '🍬 Sugarcane',
      currentPrice: 340,
      prevPrice: 335,
      change: 1.5,
      unit: 'per quintal',
      trend: 'up',
      demand: 'Medium',
      bestMarket: 'Kolhapur Mandi',
    },
  ];

  const news = [
    {
      id: 1,
      title: 'Wheat Prices Rise Due to Export Demand',
      date: '2 hours ago',
      impact: 'positive',
      source: 'Agriculture Ministry',
    },
    {
      id: 2,
      title: 'Heavy Rain Forecast for Next Week',
      date: '4 hours ago',
      impact: 'warning',
      source: 'Weather Alert',
    },
    {
      id: 3,
      title: 'Government Announces Minimum Support Price (MSP)',
      date: '1 day ago',
      impact: 'positive',
      source: 'Official Notice',
    },
  ];

  const filteredPrices = selectedCategory === 'all'
    ? cropPrices
    : cropPrices.filter(crop => crop.name.toLowerCase().includes(selectedCategory));

  const renderPriceCard = ({ item }: any) => (
    <TouchableOpacity style={styles.priceCard}>
      <View style={styles.priceHeader}>
        <View>
          <Text style={styles.cropName}>{item.name}</Text>
          <Text style={styles.unit}>{item.unit}</Text>
        </View>
        <View
          style={[
            styles.trendBadge,
            { backgroundColor: item.trend === 'up' ? '#c8e6c9' : '#ffccbc' },
          ]}
        >
          <Ionicons
            name={item.trend === 'up' ? 'arrow-up' : 'arrow-down'}
            size={14}
            color={item.trend === 'up' ? '#2e7d32' : '#d84315'}
          />
          <Text
            style={[
              styles.trendText,
              { color: item.trend === 'up' ? '#2e7d32' : '#d84315' },
            ]}
          >
            {item.change}%
          </Text>
        </View>
      </View>

      <View style={styles.priceRow}>
        <View>
          <Text style={styles.priceLabel}>{t('market.currentPrice')}</Text>
          <Text style={styles.currentPrice}>₹{item.currentPrice}</Text>
        </View>
        <View>
          <Text style={styles.priceLabel}>{t('market.previous')}</Text>
          <Text style={styles.prevPrice}>₹{item.prevPrice}</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.infoBadge}>
          <Text style={styles.infoBadgeLabel}>{t('market.demand')}:</Text>
          <Text style={styles.infoBadgeValue}>{item.demand}</Text>
        </View>
        <View style={styles.infoBadge}>
          <Text style={styles.infoBadgeLabel}>{t('market.bestMarket')}:</Text>
          <Text style={styles.infoBadgeValue}>{item.bestMarket}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderNewsCard = ({ item }: any) => (
    <View
      style={[
        styles.newsCard,
        {
          borderLeftColor:
            item.impact === 'positive'
              ? Colors.secondary
              : item.impact === 'warning'
              ? Colors.accent
              : Colors.earth,
        },
      ]}
    >
      <View style={styles.newsHeader}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <View
          style={[
            styles.newsImpactBadge,
            {
              backgroundColor:
                item.impact === 'positive'
                  ? '#e8f5e9'
                  : item.impact === 'warning'
                  ? '#fff3e0'
                  : '#eceff1',
            },
          ]}
        >
          <Ionicons
            name={
              item.impact === 'positive'
                ? 'checkmark-circle'
                : item.impact === 'warning'
                ? 'alert-circle'
                : 'information-circle'
            }
            size={14}
            color={
              item.impact === 'positive'
                ? Colors.secondary
                : item.impact === 'warning'
                ? Colors.accent
                : Colors.earth
            }
          />
        </View>
      </View>
      <Text style={styles.newsSource}>{item.source}</Text>
      <Text style={styles.newsDate}>{item.date}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>📈 {t('market.marketPrices')}</Text>
          <Text style={styles.headerSubtitle}>{t('market.marketSubtitle')}</Text>
        </View>

        {/* Category Filter */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'all' && styles.filterButtonActive]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedCategory === 'all' && styles.filterButtonTextActive,
              ]}
            >
              {t('market.all')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'wheat' && styles.filterButtonActive]}
            onPress={() => setSelectedCategory('wheat')}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedCategory === 'wheat' && styles.filterButtonTextActive,
              ]}
            >
              {t('market.wheat')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'maize' && styles.filterButtonActive]}
            onPress={() => setSelectedCategory('maize')}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedCategory === 'maize' && styles.filterButtonTextActive,
              ]}
            >
              {t('market.maize')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, selectedCategory === 'cotton' && styles.filterButtonActive]}
            onPress={() => setSelectedCategory('cotton')}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedCategory === 'cotton' && styles.filterButtonTextActive,
              ]}
            >
              {t('market.cotton')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Price Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💰 Crop Prices</Text>
          <FlatList
            data={filteredPrices}
            renderItem={renderPriceCard}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          />
        </View>

        {/* Market News */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📰 Market News</Text>
          <FlatList
            data={news}
            renderItem={renderNewsCard}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />
        </View>

        {/* Market Tips */}
        <View style={[styles.section, { marginBottom: 20 }]}>
          <Text style={styles.sectionTitle}>💡 Farming Tips</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color={Colors.accent} />
            <Text style={styles.tipText}>
              Monitor market trends daily and sell when prices peak. Use forecasts to plan your harvest timing.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MarketScreen;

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

  // Header
  header: {
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#666',
  },

  // Filter
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },

  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },

  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },

  filterButtonTextActive: {
    color: '#fff',
  },

  // Section
  section: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
  },

  // Price Card
  priceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  cropName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },

  unit: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },

  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },

  trendText: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  priceLabel: {
    fontSize: 11,
    color: '#888',
    marginBottom: 4,
  },

  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  prevPrice: {
    fontSize: 13,
    color: '#aaa',
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },

  infoBadge: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 8,
  },

  infoBadgeLabel: {
    fontSize: 10,
    color: '#888',
    fontWeight: '500',
  },

  infoBadgeValue: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 2,
  },

  // News Card
  newsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },

  newsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    flex: 1,
    marginRight: 8,
  },

  newsImpactBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  newsSource: {
    fontSize: 11,
    color: '#888',
    fontWeight: '500',
    marginBottom: 4,
  },

  newsDate: {
    fontSize: 10,
    color: '#aaa',
  },

  // Tip Card
  tipCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  tipText: {
    fontSize: 12,
    color: '#555',
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
  },
});
