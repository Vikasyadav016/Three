import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

interface BackCTAProps {
  label?: string;
  onPress?: () => void;
  route?: string;
  style?: ViewStyle;
  testID?: string;
  title?: string;
  /** Show as simple inline button (small) instead of full header */
  compact?: boolean;
  /** Custom icon name for back button */
  iconName?: string;
}

/**
 * @deprecated Use PageHeader component instead for consistent global placement.
 * BackCTA is kept for backward compatibility but is being phased out.
 * Migration: Replace <BackCTA title="..." /> with <PageHeader title="..." />
 */
const BackCTA: React.FC<BackCTAProps> = ({
  label,
  onPress,
  route,
  style,
  testID,
  title = '',
  compact = false,
  iconName = 'chevron-back',
}) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else if (route) {
      router.navigate(route as any);
    } else {
      router.back();
    }
  };

  if (compact) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        style={[styles.compactButton, style]}
        testID={testID}
      >
        <Ionicons name={iconName as any} size={24} color={Colors.primary} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={handlePress}
        style={[styles.backButton, style]}
        testID={testID}
      >
        <Ionicons name={iconName as any} size={24} color={Colors.primary} />
        {label && <Text style={styles.backButtonText}>{label}</Text>}
      </TouchableOpacity>
      {title && <Text style={styles.headerTitle}>{title}</Text>}
      <View style={{ width: 50 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 4,
  },

  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },

  compactButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  headerTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.primary,
  },
});

export default BackCTA;
