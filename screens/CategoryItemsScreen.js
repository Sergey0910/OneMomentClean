import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';

export default function CategoryItemsScreen({ navigation, route }) {
  const categoryName = route?.params?.category || 'Салаты';
  const [cartCount, setCartCount] = useState(3);
  const [cartTotal, setCartTotal] = useState(45);

  // Тестовые блюда
  const menuItems = [
    {
      id: 1,
      name: 'Цезарь с курицей',
      description: 'Листья салата, курица гриль, сыр пармезан, гренки, соус цезарь',
      price: 12.99,
      image: '🥗',
      popular: true
    },
    {
      id: 2,
      name: 'Греческий салат',
      description: 'Помидоры, огурцы, перец, оливки, сыр фета, оливковое масло',
      price: 10.99,
      image: '🥗'
    },
    {
      id: 3,
      name: 'Салат с тунцом',
      description: 'Микс салатов, тунец, яйцо, помидоры черри, оливки',
      price: 14.99,
      image: '🥗',
      new: true
    },
    {
      id: 4,
      name: 'Овощной салат',
      description: 'Свежие овощи, зелень, лимонная заправка',
      price: 8.99,
      image: '🥗'
    },
    {
      id: 5,
      name: 'Салат с креветками',
      description: 'Тигровые креветки, авокадо, манго, руккола',
      price: 18.99,
      image: '🥗',
      popular: true
    }
  ];

  const handleAddToCart = (item) => {
    setCartCount(cartCount + 1);
    setCartTotal(cartTotal + item.price);
    Alert.alert(
      'Добавлено в корзину',
      `${item.name} - $${item.price}`,
      [{ text: 'OK' }],
      { cancelable: true }
    );
  };

  const handleItemPress = (item) => {
    navigation.navigate('ItemDetail', { item });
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
        
        <Text style={styles.headerTitle}>{categoryName}</Text>
        
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Фильтры */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        <TouchableOpacity style={[styles.filterChip, styles.filterActive]}>
          <Text style={styles.filterTextActive}>Все</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Популярные</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Новинки</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Вегетарианские</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Список блюд */}
      <ScrollView style={styles.itemsList}>
        {menuItems.map((item) => (
          <TouchableOpacity 
            key={item.id}
            style={styles.itemCard}
            onPress={() => handleItemPress(item)}
            activeOpacity={0.9}
          >
            <View style={styles.itemImage}>
              <Text style={styles.itemEmoji}>{item.image}</Text>
              {item.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.badgeText}>ХИТ</Text>
                </View>
              )}
              {item.new && (
                <View style={styles.newBadge}>
                  <Text style={styles.badgeText}>NEW</Text>
                </View>
              )}
            </View>
            
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDescription} numberOfLines={2}>
                {item.description}
              </Text>
              
              <View style={styles.itemFooter}>
                <Text style={styles.itemPrice}>${item.price}</Text>
                <TouchableOpacity 
                  style={styles.addButton}
                  onPress={() => handleAddToCart(item)}
                >
                  <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Корзина */}
      <View style={styles.cartBar}>
        <View style={styles.cartInfo}>
          <View style={styles.cartBadge}>
            <Text style={styles.cartCount}>{cartCount}</Text>
          </View>
          <Text style={styles.cartLabel}>Корзина</Text>
          <Text style={styles.cartTotal}>${cartTotal.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.checkoutButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={styles.checkoutText}>Перейти</Text>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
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
  filters: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 10,
  },
  filterActive: {
    backgroundColor: '#10B981',
  },
  filterText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  itemsList: {
    flex: 1,
    padding: 20,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImage: {
    width: 100,
    height: 100,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    position: 'relative',
  },
  itemEmoji: {
    fontSize: 48,
  },
  popularBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  newBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 10,
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#10B981',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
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