import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function RestaurantMenuScreen({ navigation, route }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const restaurantName = route?.params?.restaurant || 'Burger House';
  const tableNumber = route?.params?.table || '12';

  const menuCategories = [
    { id: 1, name: 'Салаты', icon: '🥗', colors: ['#10B981', '#34D399'] },
    { id: 2, name: 'Супы', icon: '🍲', colors: ['#F59E0B', '#FBB03B'] },
    { id: 3, name: 'Горячее', icon: '🍖', colors: ['#EF4444', '#F87171'] },
    { id: 4, name: 'Десерты', icon: '🍰', colors: ['#8B5CF6', '#A78BFA'] },
    { id: 5, name: 'Напитки', icon: '🥤', colors: ['#3B82F6', '#60A5FA'] },
    { id: 6, name: 'Бар', icon: '🍺', colors: ['#F97316', '#FB923C'] },
  ];

  const handleCategoryPress = (category) => {
    Alert.alert(category.name, 'Загружаем блюда категории...');
    // Здесь будет переход к списку блюд
  };

  const handleCallWaiter = () => {
    Alert.alert(
      '🔔 Вызов официанта',
      'Официант уведомлен и придет в течение 2 минут',
      [{ text: 'OK' }]
    );
  };

  const handleCheckout = () => {
    if (cartCount === 0) {
      Alert.alert('Корзина пуста', 'Добавьте блюда для оформления заказа');
      return;
    }
    Alert.alert(
      'Оформление заказа',
      `Сумма: $${cartTotal.toFixed(2)}`,
      [
        { text: 'Отмена', style: 'cancel' },
        { text: 'Оплатить', onPress: () => navigation.navigate('Payment') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Шапка */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.restaurantName}>{restaurantName}</Text>
          <Text style={styles.tableNumber}>Стол {tableNumber}</Text>
        </View>
        
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Баннер с акциями */}
        <LinearGradient
          colors={['#8B5CF6', '#EC4899']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.promoBanner}
        >
          <Text style={styles.promoEmoji}>🎉</Text>
          <View style={styles.promoContent}>
            <Text style={styles.promoTitle}>Акции и новинки</Text>
            <Text style={styles.promoText}>Скидка 20% на все десерты</Text>
          </View>
        </LinearGradient>

        {/* Быстрые действия */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>ℹ️</Text>
            <Text style={styles.actionText}>О нас</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.actionButtonHighlight]}
            onPress={handleCallWaiter}
          >
            <Text style={styles.actionIcon}>🔔</Text>
            <Text style={styles.actionText}>Вызвать{'\n'}официанта</Text>
          </TouchableOpacity>
        </View>

        {/* Меню категорий */}
        <Text style={styles.sectionTitle}>Меню</Text>
        <View style={styles.menuGrid}>
          {menuCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(category)}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={category.colors}
                style={styles.categoryGradient}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Корзина */}
      <View style={styles.cartBar}>
        <View style={styles.cartInfo}>
          <View style={styles.cartBadge}>
            <Text style={styles.cartCount}>{cartCount || 3}</Text>
          </View>
          <Text style={styles.cartLabel}>Корзина</Text>
          <Text style={styles.cartTotal}>${cartTotal || 45}.00</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutText}>Оформить</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '#374151',
  },
  headerCenter: {
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  tableNumber: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  searchButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    fontSize: 24,
  },
  scrollView: {
    flex: 1,
  },
  promoBanner: {
    margin: 20,
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoEmoji: {
    fontSize: 40,
    marginRight: 15,
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 5,
  },
  promoText: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  quickActions: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 15,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  actionButtonHighlight: {
    borderColor: '#F59E0B',
    backgroundColor: '#FEF3C7',
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginLeft: 20,
    marginBottom: 15,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    paddingBottom: 120,
  },
  categoryCard: {
    width: '47%',
    height: 150,
    margin: '1.5%',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryGradient: {
    flex: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  cartBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cartInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartBadge: {
    backgroundColor: '#EF4444',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cartCount: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  cartLabel: {
    fontSize: 16,
    color: '#374151',
    marginRight: 10,
  },
  cartTotal: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  checkoutButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 12,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});