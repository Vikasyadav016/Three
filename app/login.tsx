import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import Loader from '@/components/ui/Loader';
import PageHeader from '@/components/ui/PageHeader';
import { useToast } from '@/components/ui/ToastProvider';
import { useLocalization } from '@/localization/LocalizationProvider';
import { useAuth } from '@/contexts/AuthContext';

const LoginScreen = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const { t } = useLocalization();
  const { login, loginWithOtp, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/(tabs)/home');
    }
  }, [isLoading, user, router]);

  const [isOtpLogin, setIsOtpLogin] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    // TODO: Implement send OTP API
    console.log('Sending OTP to:', phone);
    setOtpSent(true);
  };

  const handleLogin = async () => {
    console.log('Login attempt:', { phone, password: isOtpLogin ? 'OTP' : password, isOtpLogin });
    try {
      if (isOtpLogin) {
        await loginWithOtp(phone, otp);
      } else {
        await login(phone, password);
      }
      console.log('Login success');
      showToast(t('auth.loginSuccess'), 'success');
      router.replace('/(tabs)/home');
    } catch (error: any) {
      console.log('Login error:', error);
      showToast(error.message || t('auth.loginFailed'), 'error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <PageHeader title={t('auth.login')} backRoute="/" />

      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <Text style={styles.pageTitle}>🌾 {t('auth.farmerLogin')}</Text>
          <Text style={styles.pageSubtitle}>{t('auth.loginContinue')}</Text>
          <View style={styles.switchContainer}>
            <Text style={!isOtpLogin ? styles.activeLabel : styles.label}>
              {t('auth.password')}
            </Text>

            <Switch
              value={isOtpLogin}
              onValueChange={(val) => {
                setIsOtpLogin(val);
                setOtpSent(false);
              }}
              thumbColor="#2e7d32"
            />

            <Text style={isOtpLogin ? styles.activeLabel : styles.label}>
              {t('auth.otp')}
            </Text>
          </View>

          {/* Phone */}
          <TextInput
            style={styles.input}
              placeholder={t('common.phoneNumberPlaceholder')}
            onChangeText={setPhone}
          />

          {/* OTP LOGIN */}
          {isOtpLogin ? (
            <>
              {!otpSent ? (
                <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
                  <Text style={styles.buttonText}>Send OTP</Text>
                </TouchableOpacity>
              ) : (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder={t('auth.otp')}
                    keyboardType="number-pad"
                    value={otp}
                    onChangeText={setOtp}
                  />

                  <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>{t('auth.verifyLogin')}</Text>
                  </TouchableOpacity>
                </>
              )}
            </>
          ) : (
            <>
              {/* Password */}
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder={t('auth.password')}
                  secureTextEntry={secureText}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setSecureText(!secureText)}>
                  <Text style={styles.toggle}>
                    {secureText ? t('auth.show') : t('auth.hide')}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity>
                <Text style={styles.forgot}>{t('auth.forgotPassword')}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>{t('auth.login')}</Text>
              </TouchableOpacity>
            </>
          )}

          {/* Signup */}
          <View style={styles.signupContainer}>
            <Text>{t('auth.newUser')}</Text>
            <TouchableOpacity onPress={() => router.navigate('/signup')}>
              <Text style={styles.signup}> {t('auth.signUp')}</Text>
            </TouchableOpacity>
          </View>

        </View>

      </View>

      {/* Loader */}
      <Loader 
        visible={isLoading} 
        text={t('auth.authenticating')} 
      />
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fff5',
  },

  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F7A3A',
    textAlign: 'center',
    marginBottom: 10,
  },

  pageSubtitle: {
    textAlign: 'center',
    marginBottom: 22,
    color: '#4B5563',
    fontSize: 16,
    lineHeight: 24,
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  label: {
    color: '#777',
    marginHorizontal: 10,
  },

  activeLabel: {
    color: '#2e7d32',
    fontWeight: 'bold',
    marginHorizontal: 10,
  },

  input: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    paddingHorizontal: 10,
  },

  passwordInput: {
    flex: 1,
    padding: 12,
  },

  toggle: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  forgot: {
    textAlign: 'right',
    color: '#2e7d32',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#2e7d32',
    padding: 14,
    borderRadius: 10,
    marginTop: 5,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },

  signup: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
});