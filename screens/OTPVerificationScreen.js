import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  ScrollView,
  Alert
} from 'react-native';
import UniversalSafeArea from '../components/UniversalSafeArea';
import { isWeb } from '../utils/platform';
import AuthManager from '../utils/AuthManager';

export default function OTPVerificationScreen({ navigation, route }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef([]);
  const phone = route?.params?.phone || '+7 999 999-99-99';

  useEffect(() => {
    // Фокус на первом инпуте
    if (!isWeb) {
      inputRefs.current[0]?.focus();
    }
    
    // Таймер обратного отсчета
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (value, index) => {
    // Только цифры
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Автоматический переход на следующий инпут
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Автоматическая отправка при заполнении всех полей
    if (index === 5 && value) {
      const fullOtp = newOtp.join('');
      if (fullOtp.length === 6) {
        handleVerify(fullOtp);
      }
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code = null) => {
    const otpCode = code || otp.join('');
    if (otpCode.length === 6) {
      setIsLoading(true);
      
      if (!isWeb) {
        Keyboard.dismiss();
      }
      
      try {
        // В реальном приложении здесь проверка кода через API
        // Для демо - любой 6-значный код валидный
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Сохраняем авторизацию
        const saved = await AuthManager.saveAuth(phone);
        
        if (saved) {
          // Переходим на главную
          navigation.replace('Home');
        } else {
          Alert.alert('Ошибка', 'Не удалось сохранить авторизацию');
        }
      } catch (error) {
        Alert.alert('Ошибка', 'Что-то пошло не так');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleResend = () => {
    setTimer(60);
    setOtp(['', '', '', '', '', '']);
    if (!isWeb) {
      inputRefs.current[0]?.focus();
    }
    
    // В реальном приложении здесь повторная отправка SMS
    Alert.alert('Код отправлен', 'Новый код отправлен на ваш номер');
  };

  const isValidOtp = otp.every(digit => digit !== '');

  return (
    <UniversalSafeArea>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>Проверка номера</Text>
            <Text style={styles.subtitle}>
              Код отправлен на номер
            </Text>
            <Text style={styles.phone}>{phone}</Text>
          </View>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                style={[
                  styles.otpInput,
                  digit && styles.otpInputFilled
                ]}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType={isWeb ? "number" : "number-pad"}
                maxLength={1}
                selectTextOnFocus
                autoComplete="off"
                editable={!isLoading}
              />
            ))}
          </View>

          <TouchableOpacity
            style={[
              styles.verifyButton,
              (!isValidOtp || isLoading) && styles.verifyButtonDisabled
            ]}
            onPress={() => handleVerify()}
            disabled={!isValidOtp || isLoading}
            activeOpacity={0.8}
          >
            <Text style={styles.verifyButtonText}>
              {isLoading ? 'Проверка...' : 'Подтвердить'}
            </Text>
          </TouchableOpacity>

          <View style={styles.resendContainer}>
            {timer > 0 ? (
              <Text style={styles.timerText}>
                Отправить повторно через {timer} сек
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendText}>
                  Отправить код повторно
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.footer}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.changeNumber}>
                Изменить номер телефона
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.demoHint}>
            <Text style={styles.demoText}>
              💡 Для демо: введите любые 6 цифр
            </Text>
          </View>
        </View>
      </ScrollView>
    </UniversalSafeArea>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    minHeight: isWeb ? '100vh' : undefined,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    cursor: isWeb ? 'pointer' : undefined,
  },
  backText: {
    fontSize: 28,
    color: '#374151',
    userSelect: 'none',
  },
  header: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    userSelect: 'none',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 4,
    userSelect: 'none',
  },
  phone: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    userSelect: 'none',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  otpInput: {
    width: isWeb ? 48 : 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1F2937',
    backgroundColor: '#FFFFFF',
    outlineStyle: 'none',
  },
  otpInputFilled: {
    borderColor: '#10B981',
    backgroundColor: '#F0FDF4',
  },
  verifyButton: {
    backgroundColor: '#10B981',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    cursor: isWeb ? 'pointer' : undefined,
  },
  verifyButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
    cursor: isWeb ? 'not-allowed' : undefined,
  },
  verifyButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    userSelect: 'none',
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  timerText: {
    fontSize: 14,
    color: '#6B7280',
    userSelect: 'none',
  },
  resendText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    cursor: isWeb ? 'pointer' : undefined,
    userSelect: 'none',
  },
  footer: {
    alignItems: 'center',
  },
  changeNumber: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    cursor: isWeb ? 'pointer' : undefined,
    userSelect: 'none',
  },
  demoHint: {
    marginTop: 40,
    alignItems: 'center',
  },
  demoText: {
    fontSize: 12,
    color: '#9CA3AF',
    userSelect: 'none',
  },
});