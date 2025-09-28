import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { OneMomentTheme as theme } from '../utils/theme';

const { width, height } = Dimensions.get('window');

/**
 * Улучшенный Splash Screen с градиентами и анимациями
 * Основан на HTML дизайне для OneMomentClean
 */
const SplashScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    StatusBar.setBarStyle('light-content');
    
    // Запускаем анимации последовательно
    Animated.sequence([
      // Появление и увеличение логотипа
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: theme.animations.duration.slow,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      
      // Анимация прогресс-бара
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start(() => {
      // Переход на следующий экран
      setTimeout(() => {
        navigation.replace('PhoneLogin');
      }, 500);
    });

    // Пульсация логотипа
    const createPulse = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };
    
    createPulse();
  }, []);

  return (
    <LinearGradient
      colors={theme.gradients.primary}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        {/* Logo Container with animation */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              transform: [
                { scale: Animated.multiply(scaleAnim, pulseAnim) },
              ],
            },
          ]}
        >
          <View style={styles.logoInner}>
            <LinearGradient
              colors={theme.gradients.primary}
              style={styles.logoGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.logoText}>1M</Text>
            </LinearGradient>
          </View>
        </Animated.View>

        {/* App Name with fade animation */}
        <Animated.View
          style={{
            opacity: fadeAnim,
          }}
        >
          <Text style={styles.appName}>OneMoment</Text>
          <Text style={styles.tagline}>Путешествуй без границ</Text>
        </Animated.View>

        {/* Animated Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <Animated.Text
            style={[
              styles.loadingText,
              {
                opacity: fadeAnim,
              },
            ]}
          >
            Загрузка...
          </Animated.Text>
        </View>

        {/* Version */}
        <Text style={styles.version}>v1.0.0</Text>
      </Animated.View>

      {/* Декоративные элементы */}
      <View style={styles.decoration}>
        <View style={[styles.circle, styles.circleTop]} />
        <View style={[styles.circle, styles.circleBottom]} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  logoContainer: {
    marginBottom: theme.spacing.xl,
    ...theme.shadows.xl,
  },
  logoInner: {
    width: 150,
    height: 150,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
  },
  logoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: theme.colors.white,
    letterSpacing: -2,
  },
  appName: {
    ...theme.typography.h1,
    fontSize: 36,
    color: theme.colors.white,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
    fontWeight: 'bold',
    letterSpacing: -1,
  },
  tagline: {
    ...theme.typography.body1,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: theme.spacing.xl,
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: theme.spacing.xl,
  },
  progressBar: {
    width: 200,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.white,
    borderRadius: 2,
  },
  loadingText: {
    ...theme.typography.caption,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: theme.spacing.sm,
  },
  version: {
    position: 'absolute',
    bottom: 50,
    ...theme.typography.caption,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  decoration: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
  circle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  circleTop: {
    top: -150,
    right: -100,
  },
  circleBottom: {
    bottom: -150,
    left: -100,
  },
});

export default SplashScreen;
