import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView,
  ScrollView
} from 'react-native';
import UniversalSafeArea from '../components/UniversalSafeArea';
import { keyboardBehavior, isWeb } from '../utils/platform';

export default function PhoneLoginScreen({ navigation }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+7');

  const formatPhoneNumber = (text) => {
    // Удаляем все не-цифры
    const cleaned = text.replace(/\D/g, '');
    
    // Форматируем как (XXX) XXX-XX-XX
    let formatted = '';
    if (cleaned.length > 0) {
      if (cleaned.length <= 3) {
        formatted = `(${cleaned}`;
      } else if (cleaned.length <= 6) {
        formatted = `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
      } else if (cleaned.length <= 8) {
        formatted = `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
      } else if (cleaned.length <= 10) {
        formatted = `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 8)}-${cleaned.slice(8)}`;
      } else {
        formatted = `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 8)}-${cleaned.slice(8, 10)}`;
      }
    }
    
    setPhoneNumber(formatted);
  };

  const handleContinue = () => {
    // Проверяем что номер полный
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    if (cleanedNumber.length === 10) {
      navigation.navigate('OTPVerification', { 
        phone: `${countryCode}${cleanedNumber}` 
      });
    }
  };

  const isValidNumber = phoneNumber.replace(/\D/g, '').length === 10;

  return (
    <UniversalSafeArea>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <KeyboardAvoidingView 
          style={styles.content}
          behavior={keyboardBehavior()}
        >
          <View style={styles.header}>
            <Text style={styles.logo}>1M</Text>
            <Text style={styles.title}>Добро пожаловать!</Text>
            <Text style={styles.subtitle}>
              Введите номер телефона для входа
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.countryCodeContainer}>
              <Text style={styles.countryCode}>{countryCode}</Text>
            </View>
            
            <TextInput
              style={styles.phoneInput}
              placeholder="(999) 999-99-99"
              placeholderTextColor="#9CA3AF"
              value={phoneNumber}
              onChangeText={formatPhoneNumber}
              keyboardType={isWeb ? "tel" : "phone-pad"}
              maxLength={15}
              autoComplete={isWeb ? "tel" : "off"}
            />
          </View>

          <TouchableOpacity 
            style={[
              styles.continueButton, 
              !isValidNumber && styles.continueButtonDisabled
            ]}
            onPress={handleContinue}
            disabled={!isValidNumber}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>
              Получить код
            </Text>
          </TouchableOpacity>

          <Text style={styles.terms}>
            Продолжая, вы соглашаетесь с{' '}
            <Text style={styles.termsLink}>условиями использования</Text>
            {' '}и{' '}
            <Text style={styles.termsLink}>политикой конфиденциальности</Text>
          </Text>
        </KeyboardAvoidingView>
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
    justifyContent: 'center',
    minHeight: isWeb ? '100vh' : undefined,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logo: {
    fontSize: 48,
    fontWeight: '900',
    color: '#10B981',
    marginBottom: 24,
    userSelect: 'none',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    userSelect: 'none',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    userSelect: 'none',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  countryCodeContainer: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRightWidth: 2,
    borderRightColor: '#E5E7EB',
  },
  countryCode: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    userSelect: 'none',
  },
  phoneInput: {
    flex: 1,
    fontSize: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
    color: '#1F2937',
    outlineStyle: 'none', // Для веба - убираем outline
  },
  continueButton: {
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
  continueButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
    cursor: isWeb ? 'not-allowed' : undefined,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    userSelect: 'none',
  },
  terms: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 18,
    userSelect: 'none',
  },
  termsLink: {
    color: '#10B981',
    fontWeight: '600',
    cursor: isWeb ? 'pointer' : undefined,
  },
});