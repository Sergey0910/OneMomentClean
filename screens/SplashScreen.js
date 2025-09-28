import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { isWeb } from '../utils/platform';
import AuthManager from '../utils/AuthManager';

export default function SplashScreen({ navigation }) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.5);

  useEffect(() => {
    // Анимация появления
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: !isWeb,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: !isWeb,
      }),
    ]).start();

    // Проверяем авторизацию
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Ждём минимум 2 секунды для красивой анимации
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Проверяем сохранённую авторизацию
      const authStatus = await AuthManager.checkAuth();
      
      if (authStatus.isAuthenticated) {
        // Если авторизован - сразу на главную
        navigation.replace('Home');
      } else {
        // Если нет - на экран входа
        navigation.replace('PhoneLogin');
      }
    } catch (error) {
      console.error('Auth check error:', error);
      // В случае ошибки - на экран входа
      navigation.replace('PhoneLogin');
    }
  };

  return (
    <View style={[styles.container, isWeb && styles.webContainer]}>
      <Animated.View 
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.logo}>1M</Text>
        <Text style={styles.title}>OneMoment</Text>
      </Animated.View>
      
      <View style={styles.footer}>
        <Text style={styles.tagline}>Путешествуй без границ</Text>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Загрузка...</Text>
        </View>
        <Text style={styles.version}>v1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webContainer: {
    height: '100vh',
    width: '100%',
    maxWidth: 428,
    margin: '0 auto',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 80,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -2,
    userSelect: 'none',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: -10,
    userSelect: 'none',
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
  },
  tagline: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    userSelect: 'none',
  },
  loadingContainer: {
    marginTop: 20,
    marginBottom: 10,
  },
  loadingText: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.7,
    userSelect: 'none',
  },
  version: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.6,
    userSelect: 'none',
  },
});