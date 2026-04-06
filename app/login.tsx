// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   Switch
// } from 'react-native';

// const LoginScreen = () => {
//   const [isOtpLogin, setIsOtpLogin] = useState(false);
//   const [phone, setPhone] = useState('');
//   const [password, setPassword] = useState('');
//   const [otp, setOtp] = useState('');
//   const [secureText, setSecureText] = useState(true);
//   const [otpSent, setOtpSent] = useState(false);

//   const handleSendOtp = () => {
//     console.log('Sending OTP to:', phone);
//     setOtpSent(true);
//   };

//   const handleLogin = () => {
//     if (isOtpLogin) {
//       console.log('Login with OTP:', phone, otp);
//     } else {
//       console.log('Login with Password:', phone, password);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
// // Centered Card for a back button and title
// <View style={styles.centerWrapper}>
//   //Write a back button and title here
// </View>

//       <View style={styles.centerWrapper}>

//         <View style={styles.card}>

//           {/* Title */}
//           <Text style={styles.title}>🌾 Farmer App</Text>
//           <Text style={styles.subtitle}>Login to continue</Text>

//           {/* Switch */}
//           <View style={styles.switchContainer}>
//             <Text style={!isOtpLogin ? styles.activeLabel : styles.label}>
//               Password
//             </Text>

//             <Switch
//               value={isOtpLogin}
//               onValueChange={(val) => {
//                 setIsOtpLogin(val);
//                 setOtpSent(false); // reset OTP state
//               }}
//               thumbColor="#2e7d32"
//             />

//             <Text style={isOtpLogin ? styles.activeLabel : styles.label}>
//               OTP
//             </Text>
//           </View>

//           {/* Phone */}
//           <TextInput
//             style={styles.input}
//             placeholder="Phone Number"
//             keyboardType="phone-pad"
//             value={phone}
//             onChangeText={setPhone}
//           />

//           {/* OTP LOGIN */}
//           {isOtpLogin ? (
//             <>
//               {!otpSent ? (
//                 <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
//                   <Text style={styles.buttonText}>Send OTP</Text>
//                 </TouchableOpacity>
//               ) : (
//                 <>
//                   <TextInput
//                     style={styles.input}
//                     placeholder="Enter OTP"
//                     keyboardType="number-pad"
//                     value={otp}
//                     onChangeText={setOtp}
//                   />

//                   <TouchableOpacity style={styles.button} onPress={handleLogin}>
//                     <Text style={styles.buttonText}>Verify & Login</Text>
//                   </TouchableOpacity>
//                 </>
//               )}
//             </>
//           ) : (
//             <>
//               {/* Password */}
//               <View style={styles.passwordContainer}>
//                 <TextInput
//                   style={styles.passwordInput}
//                   placeholder="Password"
//                   secureTextEntry={secureText}
//                   value={password}
//                   onChangeText={setPassword}
//                 />
//                 <TouchableOpacity onPress={() => setSecureText(!secureText)}>
//                   <Text style={styles.toggle}>
//                     {secureText ? 'Show' : 'Hide'}
//                   </Text>
//                 </TouchableOpacity>
//               </View>

//               <TouchableOpacity>
//                 <Text style={styles.forgot}>Forgot Password?</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.button} onPress={handleLogin}>
//                 <Text style={styles.buttonText}>Login</Text>
//               </TouchableOpacity>
//             </>
//           )}

//           {/* Signup */}
//           <View style={styles.signupContainer}>
//             <Text>New user?</Text>
//             <TouchableOpacity>
//               <Text style={styles.signup}> Sign Up</Text>
//             </TouchableOpacity>
//           </View>

//         </View>

//       </View>
//     </SafeAreaView>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5fff5',
//   },

//   centerWrapper: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },

//   card: {
//     width: '100%',
//     maxWidth: 400,
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 20,

//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 5 },
//     elevation: 6,
//   },

//   title: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#2e7d32',
//     textAlign: 'center',
//   },

//   subtitle: {
//     textAlign: 'center',
//     marginBottom: 20,
//     color: '#555',
//   },

//   switchContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 20,
//   },

//   label: {
//     color: '#777',
//     marginHorizontal: 10,
//   },

//   activeLabel: {
//     color: '#2e7d32',
//     fontWeight: 'bold',
//     marginHorizontal: 10,
//   },

//   input: {
//     backgroundColor: '#f9f9f9',
//     padding: 12,
//     borderRadius: 10,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },

//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f9f9f9',
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     marginBottom: 10,
//     paddingHorizontal: 10,
//   },

//   passwordInput: {
//     flex: 1,
//     padding: 12,
//   },

//   toggle: {
//     color: '#2e7d32',
//     fontWeight: 'bold',
//   },

//   forgot: {
//     textAlign: 'right',
//     color: '#2e7d32',
//     marginBottom: 15,
//   },

//   button: {
//     backgroundColor: '#2e7d32',
//     padding: 14,
//     borderRadius: 10,
//     marginTop: 5,
//   },

//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: 'bold',
//   },

//   signupContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 15,
//   },

//   signup: {
//     color: '#2e7d32',
//     fontWeight: 'bold',
//   },
// });

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Switch
} from 'react-native';
import { useRouter } from 'expo-router';

const LoginScreen = () => {
  const router = useRouter();

  const [isOtpLogin, setIsOtpLogin] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    console.log('Sending OTP to:', phone);
    setOtpSent(true);
  };

  const handleLogin = () => {
    if (isOtpLogin) {
      console.log('Login with OTP:', phone, otp);
    } else {
      console.log('Login with Password:', phone, password);
    }

    // Navigate after login (example)
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* Main Content */}
      <View style={styles.centerWrapper}>

        {/* Header with Back Button */}
        <View style={styles.titleCard}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.navigate('/')}>
              <Text style={styles.backButton}>← <span style={{ padding: 3 }}>Back</span></Text>
            </TouchableOpacity>

            {/* <Text style={styles.headerTitle}>Login</Text> */}

            <View style={{ width: 30 }} />
          </View>
        </View>
        <View style={styles.card}>

          <Text style={styles.title}>🌾 Farmer Login</Text>
          <Text style={styles.subtitle}>Login to continue</Text>

          {/* Switch */}
          <View style={styles.switchContainer}>
            <Text style={!isOtpLogin ? styles.activeLabel : styles.label}>
              Password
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
              OTP
            </Text>
          </View>

          {/* Phone */}
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={phone}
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
                    placeholder="Enter OTP"
                    keyboardType="number-pad"
                    value={otp}
                    onChangeText={setOtp}
                  />

                  <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Verify & Login</Text>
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
                  placeholder="Password"
                  secureTextEntry={secureText}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setSecureText(!secureText)}>
                  <Text style={styles.toggle}>
                    {secureText ? 'Show' : 'Hide'}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity>
                <Text style={styles.forgot}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
              </TouchableOpacity>
            </>
          )}

          {/* Signup */}
          <View style={styles.signupContainer}>
            <Text>New user?</Text>
            <TouchableOpacity onPress={() => router.navigate('/signup')}>
              <Text style={styles.signup}> Sign Up</Text>
            </TouchableOpacity>
          </View>

        </View>

      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fff5',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  backButton: {
    fontSize: 24,
    color: '#2e7d32',
    fontWeight: 'bold',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
  },

  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  titleCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    marginBottom: 100,
    marginTop: -50,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
    fontSize: 16,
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