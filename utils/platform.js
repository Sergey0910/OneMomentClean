// Универсальные утилиты для всех платформ
import { Platform, Dimensions } from 'react-native';

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';

export const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Максимальная ширина для веб-версии
export const maxWebWidth = 428; // iPhone 14 Pro Max width

// Респонсивные стили для веба
export const webStyles = {
  container: isWeb ? {
    maxWidth: maxWebWidth,
    margin: '0 auto',
    height: '100vh',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
  } : {},
  
  safeArea: {
    paddingTop: isWeb ? 20 : 0,
    paddingBottom: isWeb ? 20 : 0,
  }
};

// Адаптивные размеры шрифтов
export const fontSize = {
  xs: isWeb ? 12 : 12,
  sm: isWeb ? 14 : 14,
  md: isWeb ? 16 : 16,
  lg: isWeb ? 18 : 18,
  xl: isWeb ? 24 : 24,
  xxl: isWeb ? 32 : 32,
  xxxl: isWeb ? 48 : 48,
};

// Функция для безопасного использования KeyboardAvoidingView
export const keyboardBehavior = () => {
  if (isWeb) return undefined;
  return isIOS ? 'padding' : 'height';
};