import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import '../global.css';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { AlertModalProvider } from '@/components/ui/AlertModalProvider';
import { LocalizationProvider } from '@/localization/LocalizationProvider';
import { AuthProvider } from '@/contexts/AuthContext';
import { useColorScheme } from 'react-native/Libraries/Utilities/Appearance';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return ( 
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme :DefaultTheme}>
      <LocalizationProvider>
        <AlertModalProvider>
        <ToastProvider>
          <AuthProvider>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="home" />
              <Stack.Screen name="(tabs)" />
            </Stack>
            <StatusBar style="auto" />
          </AuthProvider>
        </ToastProvider>
        </AlertModalProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}