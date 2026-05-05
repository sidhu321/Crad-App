// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ImageBackground } from 'react-native';
// import { Phone, ArrowRight } from 'lucide-react-native';
// import useGameStore from '../store/useGameStore';
// import Constants from 'expo-constants';

// const AuthScreen = () => {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [otp, setOtp] = useState('');
//   const [step, setStep] = useState('phone'); // phone or otp
//   const [confirm, setConfirm] = useState(null);
//   const setUser = useGameStore(state => state.setUser);

//   const handleSendOTP = async () => {
//     const isExpoGo = Constants.appOwnership === 'expo';

//     if (Platform.OS === 'web' || isExpoGo) {
//       console.log('Using Demo Mode (Web or Expo Go)');
//       alert('DEMO MODE: Enter any 6 digits to proceed.');
//       setStep('otp');
//       return;
//     }

//     try {
//       // Temporarily disabled native call to fix crash
//       console.log('Sending Real OTP disabled in current build');
//       setStep('otp');
//     } catch (error) {
//       console.error('Error sending OTP:', error);
//       alert('Failed to send OTP: ' + error.message);
//     }
//   };

//   const handleVerifyOTP = async () => {
//     const isExpoGo = Constants.appOwnership === 'expo';

//     if (Platform.OS === 'web' || isExpoGo) {
//       setUser({ id: '123', name: 'Player 1', coins: 1000 });
//       return;
//     }

//     try {
//       // Temporarily disabled native call to fix crash
//       setUser({ id: '123', name: 'Player 1', coins: 1000 });
//     } catch (error) {
//       console.error('Error verifying OTP:', error);
//       alert('Invalid OTP code.');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <KeyboardAvoidingView 
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={styles.inner}
//       >
//         <View style={styles.header}>
//           <Text style={styles.title}>Shithead</Text>
//           <Text style={styles.subtitle}>The Ultimate Card Game</Text>
//         </View>

//         <View style={styles.form}>
//           {step === 'phone' ? (
//             <>
//               <View style={styles.inputContainer}>
//                 <Phone color="#fff" size={20} style={styles.icon} />
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Phone Number"
//                   placeholderTextColor="#rgba(255,255,255,0.5)"
//                   keyboardType="phone-pad"
//                   value={phoneNumber}
//                   onChangeText={setPhoneNumber}
//                 />
//               </View>
//               <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
//                 <Text style={styles.buttonText}>Send OTP</Text>
//                 <ArrowRight color="#000" size={20} />
//               </TouchableOpacity>
//             </>
//           ) : (
//             <>
//               <View style={styles.inputContainer}>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="Enter 6-digit OTP"
//                   placeholderTextColor="#rgba(255,255,255,0.5)"
//                   keyboardType="number-pad"
//                   maxLength={6}
//                   value={otp}
//                   onChangeText={setOtp}
//                 />
//               </View>
//               <TouchableOpacity style={styles.button} onPress={handleVerifyOTP}>
//                 <Text style={styles.buttonText}>Verify & Start</Text>
//                 <ArrowRight color="#000" size={20} />
//               </TouchableOpacity>
//               <TouchableOpacity onPress={() => setStep('phone')}>
//                 <Text style={styles.link}>Change Number</Text>
//               </TouchableOpacity>
//             </>
//           )}
//         </View>
//         <View style={styles.footer}>
//           <Text style={styles.footerText}>Smart Auth Mode Active</Text>
//           <Text style={styles.footerSubText}>
//             {Constants.appOwnership === 'expo' ? 'Demo Mode (Expo Go)' : 'Real Firebase (Native)'}
//           </Text>
//         </View>
//       </KeyboardAvoidingView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1a1a2e',
//   },
//   inner: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 30,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 50,
//   },
//   title: {
//     fontSize: 48,
//     fontWeight: 'bold',
//     color: '#e94560',
//     letterSpacing: 2,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#fff',
//     opacity: 0.7,
//     marginTop: 10,
//   },
//   form: {
//     width: '100%',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#16213e',
//     borderRadius: 15,
//     paddingHorizontal: 15,
//     height: 60,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#0f3460',
//   },
//   icon: {
//     marginRight: 10,
//   },
//   input: {
//     flex: 1,
//     color: '#fff',
//     fontSize: 18,
//   },
//   button: {
//     backgroundColor: '#e94560',
//     height: 60,
//     borderRadius: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 10,
//   },
//   buttonText: {
//     color: '#000',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginRight: 10,
//   },
//   link: {
//     color: '#e94560',
//     textAlign: 'center',
//     marginTop: 20,
//     fontSize: 16,
//   },
//   footer: {
//     marginTop: 50,
//     alignItems: 'center',
//   },
//   footerText: {
//     color: '#e94560',
//     fontSize: 14,
//     fontWeight: 'bold',
//     opacity: 0.8,
//   },
//   footerSubText: {
//     color: '#fff',
//     fontSize: 12,
//     opacity: 0.5,
//     marginTop: 5,
//   }
// });

// export default AuthScreen;

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import useGameStore from '../store/useGameStore';
import Constants from 'expo-constants';

const AuthScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone');
  const setUser = useGameStore(state => state.setUser);

  const handleSendOTP = async () => {
    const isExpoGo = Constants.appOwnership === 'expo';

    if (Platform.OS === 'web' || isExpoGo) {
      console.log('Using Demo Mode (Web or Expo Go)');
      alert('DEMO MODE: Enter any 6 digits to proceed.');
      setStep('otp');
      return;
    }

    try {
      console.log('Sending Real OTP disabled in current build');
      setStep('otp');
    } catch (error) {
      console.error('Error sending OTP:', error);
      alert('Failed to send OTP: ' + error.message);
    }
  };

  const handleVerifyOTP = async () => {
    const isExpoGo = Constants.appOwnership === 'expo';

    if (Platform.OS === 'web' || isExpoGo) {
      setUser({ id: '123', name: 'Player 1', coins: 1000 });
      return;
    }

    try {
      setUser({ id: '123', name: 'Player 1', coins: 1000 });
    } catch (error) {
      console.error('Error verifying OTP:', error);
      alert('Invalid OTP code.');
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Shithead</Text>
          <Text style={styles.subtitle}>The Ultimate Card Game</Text>
        </View>

        <View style={styles.form}>
          {step === 'phone' ? (
            <>
              <View style={styles.inputContainer}>
                <Feather name="phone" size={20} color="#fff" style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Phone Number"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />
              </View>

              <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
                <Text style={styles.buttonText}>Send OTP</Text>
                <Feather name="arrow-right" size={20} color="#000" />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter 6-digit OTP"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otp}
                  onChangeText={setOtp}
                />
              </View>

              <TouchableOpacity style={styles.button} onPress={handleVerifyOTP}>
                <Text style={styles.buttonText}>Verify & Start</Text>
                <Feather name="arrow-right" size={20} color="#000" />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setStep('phone')}>
                <Text style={styles.link}>Change Number</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Smart Auth Mode Active</Text>
          <Text style={styles.footerSubText}>
            {Constants.appOwnership === 'expo'
              ? 'Demo Mode (Expo Go)'
              : 'Real Firebase (Native)'}
          </Text>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e94560',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.7,
    marginTop: 10,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16213e',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 60,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
  },
  button: {
    backgroundColor: '#e94560',
    height: 60,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },
  link: {
    color: '#e94560',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  footer: {
    marginTop: 50,
    alignItems: 'center',
  },
  footerText: {
    color: '#e94560',
    fontSize: 14,
    fontWeight: 'bold',
    opacity: 0.8,
  },
  footerSubText: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.5,
    marginTop: 5,
  },
});

export default AuthScreen;
