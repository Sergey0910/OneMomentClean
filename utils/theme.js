/**
 * OneMoment Design System v2.0
 * Улучшенная тема на основе HTML дизайнов
 * Для OneMomentClean проекта
 */

export const OneMomentTheme = {
  // Основные цвета из HTML дизайнов
  colors: {
    // Primary палитра (зелено-синий градиент)
    primary: '#4CAF50',
    primaryLight: '#81C784',
    primaryDark: '#388E3C',
    
    // Secondary палитра (синий)
    secondary: '#2196F3',
    secondaryLight: '#64B5F6',
    secondaryDark: '#1976D2',
    
    // Коралловая палитра (акцентный цвет)
    coral: '#FF6B6B',
    coralLight: '#FF8787',
    coralDark: '#E85555',
    
    // Sunset палитра
    sunset: '#FFB347',
    sunsetLight: '#FFD08A',
    sunsetDark: '#FF9800',
    
    // Background варианты
    background: '#FFFFFF',
    backgroundLight: '#FAFAFA',
    backgroundDark: '#F5F5F5',
    surface: '#FFFFFF',
    
    // Text варианты
    text: '#212121',
    textSecondary: '#757575',
    textLight: '#9E9E9E',
    textOnPrimary: '#FFFFFF',
    textOnSecondary: '#FFFFFF',
    
    // Status цвета
    success: '#4CAF50',
    error: '#F44336',
    warning: '#FF9800',
    info: '#2196F3',
    
    // Gray scale
    gray: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
    
    // Прозрачные варианты
    overlay: 'rgba(0, 0, 0, 0.5)',
    modalBackground: 'rgba(0, 0, 0, 0.7)',
    ripple: 'rgba(0, 0, 0, 0.12)',
  },
  
  // Градиенты для красивых фонов
  gradients: {
    primary: ['#4CAF50', '#2196F3'],
    primaryReverse: ['#2196F3', '#4CAF50'],
    coral: ['#FF6B6B', '#FF8787'],
    coralReverse: ['#FF8787', '#FF6B6B'],
    sunset: ['#FF6B6B', '#FFB347'],
    ocean: ['#2196F3', '#00BCD4'],
    emerald: ['#4CAF50', '#009688'],
    purple: ['#9C27B0', '#673AB7'],
    dark: ['#424242', '#212121'],
    light: ['#FFFFFF', '#F5F5F5'],
  },
  
  // Отступы
  spacing: {
    xxs: 4,
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
    xxl: 64,
    xxxl: 96,
  },
  
  // Типографика
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold' as const,
      lineHeight: 40,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      lineHeight: 36,
      letterSpacing: -0.3,
    },
    h3: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 32,
      letterSpacing: -0.2,
    },
    h4: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 28,
      letterSpacing: -0.1,
    },
    h5: {
      fontSize: 18,
      fontWeight: '500' as const,
      lineHeight: 24,
    },
    body1: {
      fontSize: 16,
      fontWeight: 'normal' as const,
      lineHeight: 24,
      letterSpacing: 0.15,
    },
    body2: {
      fontSize: 14,
      fontWeight: 'normal' as const,
      lineHeight: 20,
      letterSpacing: 0.1,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal' as const,
      lineHeight: 16,
      letterSpacing: 0.4,
    },
    button: {
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 20,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    overline: {
      fontSize: 10,
      fontWeight: '500' as const,
      lineHeight: 14,
      letterSpacing: 1,
      textTransform: 'uppercase' as const,
    },
  },
  
  // Радиусы скругления
  borderRadius: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    full: 9999,
  },
  
  // Тени (iOS и Android)
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.20,
      shadowRadius: 24,
      elevation: 12,
    },
    xxl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 16 },
      shadowOpacity: 0.24,
      shadowRadius: 32,
      elevation: 16,
    },
  },
  
  // Анимации
  animations: {
    duration: {
      instant: 100,
      fast: 200,
      normal: 300,
      slow: 500,
      verySlow: 800,
    },
    easing: {
      linear: 'linear',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out',
      
      // React Native специфичные
      easeInQuad: [0.55, 0.085, 0.68, 0.53],
      easeOutQuad: [0.25, 0.46, 0.45, 0.94],
      easeInOutQuad: [0.455, 0.03, 0.515, 0.955],
      
      easeInCubic: [0.55, 0.055, 0.675, 0.19],
      easeOutCubic: [0.215, 0.61, 0.355, 1],
      easeInOutCubic: [0.645, 0.045, 0.355, 1],
      
      easeInQuart: [0.895, 0.03, 0.685, 0.22],
      easeOutQuart: [0.165, 0.84, 0.44, 1],
      easeInOutQuart: [0.77, 0, 0.175, 1],
    },
  },
  
  // Z-индексы для слоев
  zIndex: {
    background: -1,
    content: 0,
    card: 1,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    modalBackground: 400,
    modal: 500,
    popover: 600,
    tooltip: 700,
    toast: 800,
    loading: 900,
    notification: 1000,
  },
  
  // Breakpoints для адаптивности
  breakpoints: {
    xs: 0,
    sm: 360,
    md: 768,
    lg: 1024,
    xl: 1440,
  },
  
  // Размеры кнопок
  buttonSizes: {
    small: {
      height: 32,
      paddingHorizontal: 12,
      fontSize: 12,
    },
    medium: {
      height: 40,
      paddingHorizontal: 16,
      fontSize: 14,
    },
    large: {
      height: 48,
      paddingHorizontal: 24,
      fontSize: 16,
    },
    xlarge: {
      height: 56,
      paddingHorizontal: 32,
      fontSize: 18,
    },
  },
  
  // Иконки размеры
  iconSizes: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 32,
    xl: 40,
    xxl: 48,
  },
} as const;

// Тип для использования в TypeScript
export type Theme = typeof OneMomentTheme;

// Helper функции для работы с темой
export const getGradient = (name: keyof typeof OneMomentTheme.gradients) => {
  return OneMomentTheme.gradients[name];
};

export const getShadow = (size: keyof typeof OneMomentTheme.shadows) => {
  return OneMomentTheme.shadows[size];
};

export const getSpacing = (...args: (keyof typeof OneMomentTheme.spacing)[]) => {
  return args.map(arg => OneMomentTheme.spacing[arg]).join(' ');
};

// Экспорт по умолчанию
export default OneMomentTheme;
