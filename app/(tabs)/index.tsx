import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function LandingScreen() {
  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <Text style={styles.title}>FDIS</Text>
        <Text style={styles.subtitle}>Fasssst. Dynamic. Intuitive. Secure.</Text>
        <Text style={styles.description}>
          Welcome to FDIS, your all-in-one mobile app for productivity, tracking, and real-time insights.
        </Text>
        <Link href="/modal" style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </Link>
      </View>
      <Text style={styles.footerText}>Tap Get Started to continue.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0C0F1A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#151A2E',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 12,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#A5B1D9',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#D0D6E8',
    lineHeight: 24,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#4F9CF9',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footerText: {
    marginTop: 18,
    color: '#92A3C7',
    fontSize: 14,
  },
});
