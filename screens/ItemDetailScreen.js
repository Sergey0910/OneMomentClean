import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';

export default function ItemDetailScreen({ navigation, route }) {
  const item = route?.params?.item || {
    name: 'Цезарь с курицей',
    description: 'Листья салата, курица гриль, сыр пармезан, гренки, соус цезарь',
    price: 12.99,
    image: '🥗'
  };
  
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState({});
  const [totalPrice, setTotalPrice] = useState(item.price);

  // Модификаторы блюда
  const modifiers = [
    { id: 1, name: 'Без лука', price: 0, icon: '🚫' },
    { id: 2, name: 'Без майонеза', price: 0, icon: '🚫' },
    { id: 3, name: 'Острый соус', price: 0.99, icon: '🌶️' },
    { id: 4, name: 'Двойная порция курицы', price: 4.99, icon: '🍗' },
    { id: 5, name: 'Добавить авокадо', price: 2.99, icon: '🥑' },
    { id: 6, name: 'Экстра сыр', price: 1.99, icon: '🧀' },
  ];

  const handleModifierToggle = (modifier) => {
    const newModifiers = { ...selectedModifiers };
    if (newModifiers[modifier.id]) {
      delete newModifiers[modifier.id];
      setTotalPrice(totalPrice - modifier.price);
    } else {
      newModifiers[modifier.id] = modifier;
      setTotalPrice(totalPrice + modifier.price);
    }
    setSelectedModifiers(newModifiers);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const calculateFinalPrice = () => {
    const modifiersPrice = Object.values(selectedModifiers).reduce(
      (sum, mod) => sum + mod.price, 0
    );
    return ((item.price + modifiersPrice) * quantity).toFixed(2);
  };

  const handleAddToCart = () => {
    Alert.alert(
      '✅ Добавлено в корзину',
      `${quantity} x ${item.name}\nИтого: $${calculateFinalPrice()}`,
      [
        { text: 'Продолжить покупки', onPress: () => navigation.goBack() },
        { text: 'В корзину', onPress: () => navigation.navigate('Cart') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Шапка с фото */}
      <View style={styles.header}>
        <View style={styles.imageContainer}>
          <Text style={styles.itemImage}>{item.image}</Text>
        </View>
        
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>✕</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.likeButton}>
          <Text style={styles.likeIcon}>❤️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Информация о блюде */}
        <View style={styles.infoSection}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
          
          <View style={styles.badges}>
            <View style={styles.badge}>
              <Text style={styles.badgeIcon}>🔥</Text>
              <Text style={styles.badgeText}>280 ккал</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeIcon}>⏱️</Text>
              <Text style={styles.badgeText}>15 мин</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeIcon}>⚖️</Text>
              <Text style={styles.badgeText}>350 г</Text>
            </View>
          </View>
        </View>

        {/* Модификаторы */}
        <View style={styles.modifiersSection}>
          <Text style={styles.sectionTitle}>Добавить или убрать:</Text>
          
          {modifiers.map((modifier) => (
            <TouchableOpacity
              key={modifier.id}
              style={styles.modifierItem}
              onPress={() => handleModifierToggle(modifier)}
            >
              <View style={styles.modifierLeft}>
                <Text style={styles.modifierIcon}>{modifier.icon}</Text>
                <Text style={styles.modifierName}>{modifier.name}</Text>
                {modifier.price > 0 && (
                  <Text style={styles.modifierPrice}>+${modifier.price}</Text>
                )}
              </View>
              
              <View style={[
                styles.checkbox,
                selectedModifiers[modifier.id] && styles.checkboxActive
              ]}>
                {selectedModifiers[modifier.id] && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Количество */}
        <View style={styles.quantitySection}>
          <Text style={styles.sectionTitle}>Количество:</Text>
          
          <View style={styles.quantityControl}>
            <TouchableOpacity 
              onPress={decreaseQuantity}
              style={[styles.quantityButton, quantity === 1 && styles.quantityButtonDisabled]}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>
            
            <View style={styles.quantityValue}>
              <Text style={styles.quantityText}>{quantity}</Text>
            </View>
            
            <TouchableOpacity 
              onPress={increaseQuantity}
              style={styles.quantityButton}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Отзывы */}
        <View style={styles.reviewsSection}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Отзывы</Text>
            <View style={styles.rating}>
              <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
              <Text style={styles.ratingText}>4.8 (127)</Text>
            </View>
          </View>
          
          <View style={styles.reviewItem}>
            <Text style={styles.reviewAuthor}>Анна М.</Text>
            <Text style={styles.reviewText}>Очень вкусный салат, всегда заказываю!</Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Кнопка добавления в корзину */}
      <View style={styles.bottomBar}>
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Итого:</Text>
          <Text style={styles.priceValue}>${calculateFinalPrice()}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <Text style={styles.addToCartIcon}>🛒</Text>
          <Text style={styles.addToCartText}>В корзину</Text>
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
    height: 300,
    backgroundColor: '#fff',
    position: 'relative',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  itemImage: {
    fontSize: 120,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backIcon: {
    fontSize: 24,
    color: '#374151',
  },
  likeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  likeIcon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  infoSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  itemName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 10,
  },
  itemDescription: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginBottom: 15,
  },
  badges: {
    flexDirection: 'row',
    gap: 15,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  badgeText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  modifiersSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 15,
  },
  modifierItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modifierLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  modifierIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  modifierName: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  modifierPrice: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginRight: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  quantitySection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 10,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  quantityButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  quantityValue: {
    marginHorizontal: 30,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 12,
  },
  quantityText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  reviewsSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 10,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    fontSize: 14,
    marginRight: 5,
  },
  ratingText: {
    fontSize: 14,
    color: '#6B7280',
  },
  reviewItem: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
  },
  reviewAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 5,
  },
  reviewText: {
    fontSize: 14,
    color: '#6B7280',
  },
  bottomBar: {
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
  priceSection: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  priceValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 30,
    paddingVertical: 16,
    borderRadius: 14,
  },
  addToCartIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});