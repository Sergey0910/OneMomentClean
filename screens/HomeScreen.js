import React, { useLayoutEffect, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import UniversalSafeArea from '../components/UniversalSafeArea';
import { isWeb } from '../utils/platform';
import AuthManager from '../utils/AuthManager';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const userData = await AuthManager.getUser();
    setUser(userData);
  };

  const handleLogout = () => {
    Alert.alert(
      'Выход из аккаунта',
      'Вы уверены, что хотите выйти?',
      [
        {
          text: 'Отмена',
          style: 'cancel'
        },
        {
          text: 'Выйти',
          style: 'destructive',
          onPress: async () => {
            await AuthManager.logout();
            navigation.replace('PhoneLogin');
          }
        }
      ]
    );
  };

  const modules = [
    { 
      id: 1, 
      title: 'eSIM', 
      icon: '📱', 
      color: '#3B82F6',
      screen: 'eSIMMarketplace'
    },
    { 
      id: 2, 
      title: 'Отели', 
      icon: '🏨', 
      color: '#8B5CF6',
      screen: 'HotelSearch'
    },
    { 
      id: 3, 
      title: 'Перевод', 
      icon: '🌐', 
      color: '#EF4444',
      screen: 'VoiceTranslator'
    },
    { 
      id: 4, 
      title: 'Меню', 
      icon: '🍽️', 
      color: '#F59E0B',
      screen: 'RestaurantSearch'
    },
  ];

  const formatPhone = (phone) => {
    if (!phone) return '';
    // Убираем +7 и форматируем
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/);
    if (match) {
      return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`;
    }
    return phone;
  };

  return (
    <UniversalSafeArea>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.logoRow}>
              <View style={styles.logoContainer}>
                <Text style={styles.logo}>1M</Text>
                <Text style={styles.title}>OneMoment</Text>
              </View>
              <TouchableOpacity 
                style={styles.logoutButton}
                onPress={handleLogout}
              >
                <Text style={styles.logoutIcon}>🚪</Text>
              </TouchableOpacity>
            </View>
            {user && (
              <Text style={styles.userPhone}>
                {formatPhone(user.phone)}
              </Text>
            )}
          </View>

          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeText}>Добро пожаловать!</Text>
            <Text style={styles.welcomeSubtext}>
              Ваша авторизация сохранена на 30 дней
            </Text>
          </View>

          <View style={styles.grid}>
            {modules.map((module) => (
              <TouchableOpacity
                key={module.id}
                style={[styles.card, { backgroundColor: module.color }]}
                onPress={() => navigation.navigate(module.screen)}
                activeOpacity={0.9}
              >
                <Text style={styles.cardIcon}>{module.icon}</Text>
                <Text style={styles.cardTitle}>{module.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity 
            style={styles.qrButton}
            onPress={() => navigation.navigate('QRScanner')}
            activeOpacity={0.9}
          >
            <Text style={styles.qrText}>1M SCAN</Text>
          </TouchableOpacity>

          <View style={styles.stats}>
            <Text style={styles.statsText}>✅ Все 77 экранов подключены!</Text>
            {isWeb && (
              <Text style={styles.webText}>🌐 Web Version</Text>
            )}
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
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
    minHeight: isWeb ? '100vh' : undefined,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#10B981',
    marginRight: 10,
    userSelect: 'none',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    userSelect: 'none',
  },
  logoutButton: {
    width: 40,
    height: 40,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    cursor: isWeb ? 'pointer' : undefined,
  },
  logoutIcon: {
    fontSize: 20,
    userSelect: 'none',
  },
  userPhone: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
    userSelect: 'none',
  },
  welcomeCard: {
    backgroundColor: '#F0FDF4',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#065F46',
    marginBottom: 4,
    userSelect: 'none',
  },
  welcomeSubtext: {
    fontSize: 14,
    color: '#047857',
    userSelect: 'none',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    width: isWeb ? 'calc(50% - 8px)' : '48%',
    height: 150,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    cursor: isWeb ? 'pointer' : undefined,
    transition: isWeb ? 'transform 0.2s' : undefined,
  },
  cardIcon: {
    fontSize: 48,
    marginBottom: 10,
    userSelect: 'none',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    userSelect: 'none',
  },
  qrButton: {
    backgroundColor: '#10B981',
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    cursor: isWeb ? 'pointer' : undefined,
    transition: isWeb ? 'transform 0.2s' : undefined,
  },
  qrText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
    userSelect: 'none',
  },
  stats: {
    marginTop: 40,
    alignItems: 'center',
  },
  statsText: {
    color: '#10B981',
    fontSize: 16,
    fontWeight: '600',
    userSelect: 'none',
  },
  webText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    userSelect: 'none',
  },
});