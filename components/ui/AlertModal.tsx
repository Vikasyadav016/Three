import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

export type AlertType = 'error' | 'success' | 'warning' | 'info';

export interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

interface AlertModalProps {
  visible: boolean;
  title: string;
  message: string;
  type: AlertType;
  buttons?: AlertButton[];
  onClose: () => void;
}

const getTypeConfig = (type: AlertType) => {
  switch (type) {
    case 'error':
      return {
        icon: 'close-circle' as const,
        color: '#dc3545', // Red
        backgroundColor: '#fef2f2',
        borderColor: '#fecaca',
      };
    case 'success':
      return {
        icon: 'checkmark-circle' as const,
        color: '#28a745', // Green
        backgroundColor: '#f0f9f0',
        borderColor: '#c3e6c3',
      };
    case 'warning':
      return {
        icon: 'warning' as const,
        color: '#ffc107', // Yellow/Orange
        backgroundColor: '#fffbf0',
        borderColor: '#ffeaa7',
      };
    case 'info':
    default:
      return {
        icon: 'information-circle' as const,
        color: '#007bff', // Blue
        backgroundColor: '#f0f8ff',
        borderColor: '#b3d9ff',
      };
  }
};

const AlertModal: React.FC<AlertModalProps> = ({
  visible,
  title,
  message,
  type,
  buttons = [{ text: 'OK', style: 'default' }],
  onClose,
}) => {
  const config = getTypeConfig(type);

  const handleButtonPress = (button: AlertButton) => {
    if (button.onPress) {
      button.onPress();
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={[styles.container, { borderColor: config.borderColor }]}>
          {/* Header with Icon */}
          <View style={[styles.header, { backgroundColor: config.backgroundColor }]}>
            <Ionicons name={config.icon} size={48} color={config.color} />
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            {buttons.map((button, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.button,
                  button.style === 'cancel' && styles.cancelButton,
                  button.style === 'destructive' && styles.destructiveButton,
                  button.style === 'default' && styles.defaultButton,
                ]}
                onPress={() => handleButtonPress(button)}
              >
                <Text
                  style={[
                    styles.buttonText,
                    button.style === 'cancel' && styles.cancelButtonText,
                    button.style === 'destructive' && styles.destructiveButtonText,
                    button.style === 'default' && styles.defaultButtonText,
                  ]}
                >
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
    maxWidth: 320,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  defaultButton: {
    backgroundColor: 'transparent',
  },
  cancelButton: {
    backgroundColor: 'transparent',
  },
  destructiveButton: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  defaultButtonText: {
    color: Colors.primary,
  },
  cancelButtonText: {
    color: '#666',
  },
  destructiveButtonText: {
    color: '#dc3545',
  },
});

export default AlertModal;
