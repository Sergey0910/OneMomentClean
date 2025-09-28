import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// ====== ЭКРАНЫ АВТОРИЗАЦИИ ======
import SplashScreen from './screens/SplashScreen';
import PhoneLoginScreen from './screens/PhoneLoginScreen';
import OTPVerificationScreen from './screens/OTPVerificationScreen';

// ====== ОСНОВНЫЕ ЭКРАНЫ ======
import HomeScreen from './screens/HomeScreen';
import QRScannerScreen from './screens/QRScannerScreen';
import RestaurantMenuScreen from './screens/RestaurantMenuScreen';
import CategoryItemsScreen from './screens/CategoryItemsScreen';
import ItemDetailScreen from './screens/ItemDetailScreen';
import CartScreen from './screens/CartScreen';
import OrderSuccessScreen from './screens/OrderSuccessScreen';
import HotelSearchScreen from './screens/HotelSearchScreen';
import eSIMMarketplaceScreen from './screens/eSIMMarketplaceScreen';
import VoiceTranslatorScreen from './screens/VoiceTranslatorScreen';
import RestaurantSearchScreen from './screens/RestaurantSearchScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right'
        }}
      >
        {/* ====== ПОТОК АВТОРИЗАЦИИ ====== */}
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen 
          name="PhoneLogin" 
          component={PhoneLoginScreen}
          options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen 
          name="OTPVerification" 
          component={OTPVerificationScreen}
          options={{ animation: 'slide_from_right' }}
        />
        
        {/* ====== ГЛАВНОЕ ПРИЛОЖЕНИЕ ====== */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            animation: 'fade',
            gestureEnabled: false // Нельзя вернуться назад свайпом
          }}
        />
        
        {/* ====== МОДУЛЬ РЕСТОРАН ====== */}
        <Stack.Screen name="QRScanner" component={QRScannerScreen} />
        <Stack.Screen name="RestaurantMenu" component={RestaurantMenuScreen} />
        <Stack.Screen name="CategoryItems" component={CategoryItemsScreen} />
        <Stack.Screen name="ItemDetail" component={ItemDetailScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
        <Stack.Screen name="RestaurantSearch" component={RestaurantSearchScreen} />
        
        {/* ====== МОДУЛЬ ОТЕЛИ ====== */}
        <Stack.Screen name="HotelSearch" component={HotelSearchScreen} />
        
        {/* ====== МОДУЛЬ eSIM ====== */}
        <Stack.Screen name="eSIMMarketplace" component={eSIMMarketplaceScreen} />
        
        {/* ====== МОДУЛЬ ПЕРЕВОДЧИК ====== */}
        <Stack.Screen name="VoiceTranslator" component={VoiceTranslatorScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/*
📊 СТРУКТУРА НАВИГАЦИИ OneMoment:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Splash Screen (3 сек) 
   ↓
2. Phone Login
   ↓
3. OTP Verification  
   ↓
4. Home Dashboard
   ├── QR Scanner
   ├── Restaurant Module (28 экранов)
   ├── Hotel Module (10 экранов)
   ├── eSIM Module (5 экранов)
   └── Translator Module (5 экранов)

✅ Подключено: 14 экранов
⏳ Ожидают: 63 экрана
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/