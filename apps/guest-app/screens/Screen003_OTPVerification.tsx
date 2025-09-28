import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
  Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { z } from 'zod';
import { pb } from '../../../packages/api-client/pocketbase';
import { useStore } from '../../../packages/state/store';

// ==================== TYPES ====================
const OTPVerificationSchema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits'),
  phone: z.string(),
  requestId: z.string(),
  countryCode: z.string(),
});

type TOTPVerificationData = z.infer<typeof OTPVerificationSchema>;

interface IOTPVerificationProps {
  navigation: any;
  route: {
    params: {
      phone: string;
      requestId: string;
      countryCode: string;
    };
  };
}

interface IOTPInputRefs {
  [key: number]: TextInput | null;
}

// ==================== CONSTANTS ====================
const GRADIENT_COLORS = ['#667eea', '#764ba2'] as const;
const OTP_LENGTH = 6;
const RESEND_TIMER = 60; // seconds
const API_TIMEOUT = 10000; // 10 seconds
const VIBRATION_DURATION = 50;

// ==================== COMPONENT ====================
export const Screen003_OTPVerification: React.FC<IOTPVerificationProps> = ({ 
  navigation, 
  route 
}) => {
  // ========== PARAMS ==========
  const { phone, requestId, countryCode } = route.params;
  
  // ========== STATE ==========
  const [otpValues, setOtpValues] = useState<string[]>(new Array(OTP_LENGTH).fill(''));
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isResending, setIsResending] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [timer, setTimer] = useState<number>(RESEND_TIMER);
  const [canResend, setCanResend] = useState<boolean>(false);
  
  // ========== REFS ==========
  const inputRefs = useRef<IOTPInputRefs>({});
  const timerRef = useRef<NodeJS.Timeout>();
  
  // ========== STORE ==========
  const setAuthToken = useStore((state) => state.setAuthToken);
  const setUser = useStore((state) => state.setUser);

  // ========== COMPUTED ==========
  const otpString = useMemo(() => {
    return otpValues.join('');
  }, [otpValues]);

  const isOTPComplete = useMemo(() => {
    return otpString.length === OTP_LENGTH && !otpValues.includes('');
  }, [otpString, otpValues]);

  const formattedPhone = useMemo(() => {
    // Show last 4 digits for privacy
    if (phone.length > 4) {
      const lastFour = phone.slice(-4);
      const masked = '*'.repeat(phone.length - 4);
      return `${masked}${lastFour}`;
    }
    return phone;
  }, [phone]);

  const timerDisplay = useMemo(() => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, [timer]);

  // ========== EFFECTS ==========
  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();
    
    // Start timer
    startTimer();
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    // Auto-submit when OTP is complete
    if (isOTPComplete && !isLoading) {
      verifyOTP();
    }
  }, [isOTPComplete]);

  // ========== TIMER MANAGEMENT ==========
  const startTimer = useCallback(() => {
    setTimer(RESEND_TIMER);
    setCanResend(false);
    
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  // ========== HANDLERS ==========
  const handleOTPChange = useCallback((value: string, index: number) => {
    // Only allow digits
    if (value && !/^\d+$/.test(value)) return;
    
    // Update OTP values
    const newOTPValues = [...otpValues];
    newOTPValues[index] = value;
    setOtpValues(newOTPValues);
    setError('');
    
    // Auto-focus next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }, [otpValues]);

  const handleKeyPress = useCallback((e: any, index: number) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }, [otpValues]);

  const handlePaste = useCallback((e: any) => {
    // Handle paste event
    const pastedData = e.nativeEvent.text;
    if (!/^\d+$/.test(pastedData)) return;
    
    const pastedOTP = pastedData.slice(0, OTP_LENGTH).split('');
    const newOTPValues = [...otpValues];
    
    pastedOTP.forEach((value, index) => {
      if (index < OTP_LENGTH) {
        newOTPValues[index] = value;
      }
    });
    
    setOtpValues(newOTPValues);
    
    // Focus last filled input or last input
    const lastFilledIndex = Math.min(pastedOTP.length - 1, OTP_LENGTH - 1);
    inputRefs.current[lastFilledIndex]?.focus();
  }, [otpValues]);

  // ========== API CALLS ==========
  const verifyOTP = useCallback(async () => {
    if (isLoading) return;
    
    try {
      const data: TOTPVerificationData = {
        otp: otpString,
        phone,
        requestId,
        countryCode,
      };
      
      const validated = OTPVerificationSchema.parse(data);
      
      setIsLoading(true);
      setError('');
      
      // API call to verify OTP
      const response = await Promise.race([
        pb.send('/api/v1/auth/verify-otp', {
          method: 'POST',
          body: {
            otp: validated.otp,
            request_id: validated.requestId,
            phone: validated.phone,
          },
        }),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), API_TIMEOUT)
        ),
      ]);

      // Success - save auth data
      if (response.token) {
        setAuthToken(response.token);
        setUser(response.user);
        
        // Navigate to Home
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      }
    } catch (err: any) {
      console.error('OTP Verification Error:', err);
      
      // Vibrate on error
      Vibration.vibrate(VIBRATION_DURATION);
      
      // Handle specific error cases
      if (err.message?.includes('Invalid OTP')) {
        setError('Invalid verification code. Please try again.');
        // Clear OTP fields
        setOtpValues(new Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      } else if (err.message?.includes('Expired')) {
        setError('Verification code expired. Please request a new one.');
      } else {
        setError(err.message || 'Verification failed. Please try again.');
      }
      
      // Show alert for critical errors
      if (err.message?.includes('Expired') || err.message?.includes('timeout')) {
        Alert.alert(
          'Verification Failed',
          err.message || 'The verification code has expired.',
          [{ text: 'OK' }]
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, otpString, phone, requestId, countryCode, navigation, setAuthToken, setUser]);

  const resendOTP = useCallback(async () => {
    if (!canResend || isResending) return;
    
    setIsResending(true);
    setError('');
    
    try {
      const response = await Promise.race([
        pb.send('/api/v1/auth/send-otp', {
          method: 'POST',
          body: {
            phone,
            country_code: countryCode,
          },
        }),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), API_TIMEOUT)
        ),
      ]);

      // Update request ID if new one received
      if (response.request_id) {
        route.params.requestId = response.request_id;
      }
      
      // Reset timer and OTP fields
      startTimer();
      setOtpValues(new Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
      
      Alert.alert(
        'Code Sent',
        'A new verification code has been sent to your phone.',
        [{ text: 'OK' }]
      );
    } catch (err: any) {
      console.error('Resend OTP Error:', err);
      setError(err.message || 'Failed to resend code. Please try again.');
    } finally {
      setIsResending(false);
    }
  }, [canResend, isResending, phone, countryCode, startTimer]);

  // ========== RENDER HELPERS ==========
  const renderOTPInput = (index: number) => {
    return (
      <TextInput
        key={index}
        ref={(ref) => (inputRefs.current[index] = ref)}
        style={[
          styles.otpInput,
          otpValues[index] && styles.otpInputFilled,
          error && styles.otpInputError,
        ]}
        value={otpValues[index]}
        onChangeText={(value) => handleOTPChange(value, index)}
        onKeyPress={(e) => handleKeyPress(e, index)}
        onPaste={index === 0 ? handlePaste : undefined}
        keyboardType="number-pad"
        maxLength={1}
        selectTextOnFocus
        testID={`otp-input-${index}`}
        accessible
        accessibilityLabel={`OTP digit ${index + 1}`}
      />
    );
  };

  // ========== RENDER ==========
  return (
    <LinearGradient colors={[...GRADIENT_COLORS]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
                disabled={isLoading}
                testID="back-button"
              >
                <Icon name="arrow-left" size={24} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.title}>Verify Your Number</Text>
              <Text style={styles.subtitle}>
                Enter the 6-digit code sent to
              </Text>
              <Text style={styles.phoneNumber}>{formattedPhone}</Text>
            </View>

            {/* OTP Input Section */}
            <View style={styles.otpContainer}>
              <View style={styles.otpInputContainer}>
                {Array.from({ length: OTP_LENGTH }, (_, i) => renderOTPInput(i))}
              </View>
              
              {/* Error Message */}
              {error ? (
                <View style={styles.errorContainer}>
                  <Icon name="alert-circle" size={16} color="#ff6b6b" />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}
            </View>

            {/* Resend Section */}
            <View style={styles.resendContainer}>
              {canResend ? (
                <TouchableOpacity
                  onPress={resendOTP}
                  disabled={isResending}
                  style={styles.resendButton}
                >
                  {isResending ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <>
                      <Icon name="refresh-cw" size={16} color="#fff" />
                      <Text style={styles.resendText}>Resend Code</Text>
                    </>
                  )}
                </TouchableOpacity>
              ) : (
                <Text style={styles.timerText}>
                  Resend code in {timerDisplay}
                </Text>
              )}
            </View>

            {/* Verify Button (Manual Submit) */}
            <TouchableOpacity
              style={[
                styles.verifyButton,
                (!isOTPComplete || isLoading) && styles.buttonDisabled,
              ]}
              onPress={verifyOTP}
              disabled={!isOTPComplete || isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Verify</Text>
              )}
            </TouchableOpacity>

            {/* Help Text */}
            <View style={styles.helpContainer}>
              <Text style={styles.helpText}>
                Didn't receive the code? Check your SMS inbox
              </Text>
              <TouchableOpacity
                onPress={() => Alert.alert(
                  'Need Help?',
                  'If you\'re having trouble receiving SMS codes, please check:\n\n' +
                  '• Your phone number is correct\n' +
                  '• You have cellular service\n' +
                  '• SMS is not blocked by your carrier',
                  [{ text: 'OK' }]
                )}
              >
                <Text style={styles.helpLink}>Get Help</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

// ==================== STYLES ====================
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 40,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    padding: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  phoneNumber: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  otpContainer: {
    marginBottom: 30,
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  otpInput: {
    width: 50,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  otpInputFilled: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  otpInputError: {
    borderColor: '#ff6b6b',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  errorText: {
    color: '#ff6b6b',
    marginLeft: 6,
    fontSize: 14,
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  resendText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: '600',
  },
  timerText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
  },
  verifyButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  helpContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  helpText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  helpLink: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default Screen003_OTPVerification;