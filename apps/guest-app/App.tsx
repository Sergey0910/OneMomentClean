import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';

// Import screens
// TODO: Fix Screen001 import path when moved from root
// import Screen001_Splash from './screens/Screen001_Splash';
import Screen002_PhoneLogin from './screens/Screen002_PhoneLogin';
import Screen003_OTPVerification from './screens/Screen003_OTPVerification';
import Screen004_Home from './screens/Screen004_Home';
import Screen005_QRScanner from './screens/Screen005_QRScanner';
import Screen006_TableConfirmation from './screens/Screen006_TableConfirmation';
import Screen007_MenuCategories from './screens/Screen007_MenuCategories';
import Screen008_CategoryItems from './screens/Screen008_CategoryItems';
import Screen009_ItemDetail from './screens/Screen009_ItemDetail';
import Screen010_Cart from './screens/Screen010_Cart';

const Stack = createNativeStackNavigator();

function App(): JSX.Element {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="PhoneLogin"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          {/* Auth Flow */}
          <Stack.Screen name="PhoneLogin" component={Screen002_PhoneLogin} />
          <Stack.Screen name="OTPVerification" component={Screen003_OTPVerification} />
          <Stack.Screen name="Home" component={Screen004_Home} />
          
          {/* Restaurant Module */}
          <Stack.Screen name="QRScanner" component={Screen005_QRScanner} />
          <Stack.Screen name="TableConfirmation" component={Screen006_TableConfirmation} />
          <Stack.Screen name="MenuCategories" component={Screen007_MenuCategories} />
          <Stack.Screen name="CategoryItems" component={Screen008_CategoryItems} />
          <Stack.Screen name="ItemDetail" component={Screen009_ItemDetail} />
          <Stack.Screen name="Cart" component={Screen010_Cart} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
