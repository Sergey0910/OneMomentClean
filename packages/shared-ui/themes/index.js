/**
 * OneMoment Themes System
 * 4 уникальные темы для каждого модуля
 * Основано на HTML дизайнах
 */

import { Platform } from 'react-native';

// Базовые настройки для всех тем
const baseTheme = {
  spacing: {
    xxs: 4,
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
    xxl: 64,
  },
  
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold' as const,
      lineHeight: 40,
    },
    h2: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      lineHeight: 36,
    },
    h3: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 32,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal' as const,
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal' as const,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: 'normal' as const,
      lineHeight: 16,
    },
  },
  
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  
  shadows: {
    sm: {
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    md: {
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.12,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    lg: {
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.16,
          shadowRadius: 16,
        },
        android: {
          elevation: 8,
        },
      }),
    },
  },
  
  animations: {
    duration: {
      instant: 100,
      fast: 200,
      normal: 300,
      slow: 500,
    },
  },
};

// 🟢 Core Theme - Primary градиент (001-004)
export const CoreTheme = {
  ...baseTheme,
  name: 'Core',
  colors: {
    primary: '#4CAF50',
    primaryLight: '#81C784',
    primaryDark: '#388E3C',
    secondary: '#2196F3',
    secondaryLight: '#64B5F6',
    secondaryDark: '#1976D2',
    
    background: '#FFFFFF',
    surface: '#F5F5F5',
    text: '#212121',
    textSecondary: '#757575',
    textOnPrimary: '#FFFFFF',
    
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
  },
  gradients: {
    main: ['#4CAF50', '#2196F3'],
    reverse: ['#2196F3', '#4CAF50'],
    light: ['#81C784', '#64B5F6'],
  },
};

// 🟠 Restaurant Theme - Coral палитра (005-017)
export const RestaurantTheme = {
  ...baseTheme,
  name: 'Restaurant',
  colors: {
    primary: '#FF6B6B',
    primaryLight: '#FF8787',
    primaryDark: '#E85555',
    secondary: '#FFB347',
    secondaryLight: '#FFD08A',
    secondaryDark: '#FF9800',
    
    accent: '#4CAF50',
    accentLight: '#81C784',
    
    background: '#FFFFFF',
    surface: '#FFF5F5',
    text: '#2C1810',
    textSecondary: '#6B4423',
    textOnPrimary: '#FFFFFF',
    
    success: '#4CAF50',
    error: '#D32F2F',
    warning: '#FFA726',
    info: '#29B6F6',
  },
  gradients: {
    main: ['#FF6B6B', '#FF8787'],
    sunset: ['#FF6B6B', '#FFB347'],
    warm: ['#FFB347', '#FFD08A'],
  },
};

// 🔵 Hotel Theme - Ocean палитра (033-042)
export const HotelTheme = {
  ...baseTheme,
  name: 'Hotel',
  colors: {
    primary: '#2196F3',
    primaryLight: '#64B5F6',
    primaryDark: '#1976D2',
    secondary: '#00BCD4',
    secondaryLight: '#4DD0E1',
    secondaryDark: '#0097A7',
    
    accent: '#FFD700',
    accentLight: '#FFE57F',
    
    background: '#FFFFFF',
    surface: '#F0F7FF',
    text: '#0D47A1',
    textSecondary: '#1976D2',
    textOnPrimary: '#FFFFFF',
    
    success: '#00C853',
    error: '#D50000',
    warning: '#FFD600',
    info: '#2196F3',
  },
  gradients: {
    main: ['#2196F3', '#00BCD4'],
    ocean: ['#1976D2', '#0097A7'],
    sky: ['#64B5F6', '#4DD0E1'],
  },
};

// 🟣 eSIM Theme - Purple Tech палитра (044-047)
export const eSIMTheme = {
  ...baseTheme,
  name: 'eSIM',
  colors: {
    primary: '#9C27B0',
    primaryLight: '#BA68C8',
    primaryDark: '#7B1FA2',
    secondary: '#673AB7',
    secondaryLight: '#9575CD',
    secondaryDark: '#512DA8',
    
    accent: '#00E676',
    accentLight: '#69F0AE',
    
    background: '#FFFFFF',
    surface: '#F3E5F5',
    text: '#311B92',
    textSecondary: '#6A1B9A',
    textOnPrimary: '#FFFFFF',
    
    success: '#00E676',
    error: '#FF1744',
    warning: '#FFEA00',
    info: '#00B0FF',
  },
  gradients: {
    main: ['#9C27B0', '#673AB7'],
    tech: ['#7B1FA2', '#512DA8'],
    neon: ['#BA68C8', '#9575CD'],
  },
};

// 🟢 Translator Theme - Green палитра (048-052)
export const TranslatorTheme = {
  ...baseTheme,
  name: 'Translator',
  colors: {
    primary: '#4CAF50',
    primaryLight: '#81C784',
    primaryDark: '#388E3C',
    secondary: '#009688',
    secondaryLight: '#4DB6AC',
    secondaryDark: '#00796B',
    
    accent: '#FFC107',
    accentLight: '#FFD54F',
    
    background: '#FFFFFF',
    surface: '#E8F5E9',
    text: '#1B5E20',
    textSecondary: '#2E7D32',
    textOnPrimary: '#FFFFFF',
    
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FFC107',
    info: '#03A9F4',
  },
  gradients: {
    main: ['#4CAF50', '#009688'],
    emerald: ['#388E3C', '#00796B'],
    mint: ['#81C784', '#4DB6AC'],
  },
};

// Функция для получения темы по имени модуля
export const getTheme = (moduleName: string) => {
  switch (moduleName) {
    case 'core':
      return CoreTheme;
    case 'restaurant':
      return RestaurantTheme;
    case 'hotel':
      return HotelTheme;
    case 'esim':
      return eSIMTheme;
    case 'translator':
      return TranslatorTheme;
    default:
      return CoreTheme;
  }
};

// Экспорт всех тем
export const themes = {
  core: CoreTheme,
  restaurant: RestaurantTheme,
  hotel: HotelTheme,
  esim: eSIMTheme,
  translator: TranslatorTheme,
};

export default themes;
