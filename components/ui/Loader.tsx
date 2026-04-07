import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { Colors } from '@/constants/colors';

interface LoaderProps {
  visible: boolean;
  text?: string;
}

const Loader: React.FC<LoaderProps> = ({ visible, text = 'Loading...' }) => {
  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={visible}
      onRequestClose={() => {}}
    >
      <View style={styles.container}>
        {/* Blur Overlay */}
        <View style={styles.overlay} />

        {/* Loader Card */}
        <View style={styles.loaderCard}>
          <ActivityIndicator
            size="large"
            color={Colors.primary}
            style={styles.spinner}
          />
          <Text style={styles.loaderText}>{text}</Text>
        </View>
      </View>
    </Modal>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(-1px)',
  },

  loaderCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 32,
    paddingHorizontal: 40,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    minWidth: 200,
  },

  spinner: {
    marginBottom: 16,
  },

  loaderText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
  },
});
