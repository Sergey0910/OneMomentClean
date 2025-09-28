#!/bin/bash

echo "╔════════════════════════════════════════════╗"
echo "║   🚀 ГЕНЕРАТОР 77 ЭКРАНОВ OneMoment        ║"
echo "╚════════════════════════════════════════════╝"
echo ""

cd /Users/whysophie/Desktop/OneMomentClean

# Создаём папку screens если её нет
mkdir -p screens

echo "📝 Создаю все 77 экранов..."
echo ""

# Массив всех экранов
SCREENS=(
    "CartScreen:Корзина"
    "PaymentMethodSelectionScreen:Выбор способа оплаты"
    "PaymentProcessScreen:Процесс оплаты"
    "OrderSuccessScreen:Успешный заказ"
    "OrderTrackingScreen:Отслеживание заказа"
    "OrderHistoryScreen:История заказов"
    "RestaurantSearchScreen:Поиск ресторанов"
    "RestaurantFiltersScreen:Фильтры ресторанов"
    "RestaurantDetailsScreen:Детали ресторана"
    "ReviewsScreen:Отзывы"
    "WriteReviewScreen:Написать отзыв"
    "FavoritesScreen:Избранное"
    "PromotionsScreen:Акции"
    "LoyaltyProgramScreen:Программа лояльности"
    "ReferralProgramScreen:Реферальная программа"
    "SettingsScreen:Настройки"
    "ProfileEditScreen:Редактировать профиль"
    "PaymentMethodsScreen:Способы оплаты"
    "AddCardScreen:Добавить карту"
    "NotificationsScreen:Уведомления"
    "LanguageScreen:Язык"
    "SupportScreen:Поддержка"
    "FAQScreen:Частые вопросы"
    "HotelSearchScreen:Поиск отелей"
    "HotelListScreen:Список отелей"
    "HotelDetailsScreen:Детали отеля"
    "RoomSelectionScreen:Выбор номера"
    "BookingDetailsScreen:Детали бронирования"
    "GuestInfoScreen:Информация о госте"
    "BookingPaymentScreen:Оплата бронирования"
    "BookingConfirmationScreen:Подтверждение бронирования"
    "DigitalCheckinScreen:Цифровая регистрация"
    "DigitalKeyScreen:Цифровой ключ"
    "eSIMMarketplaceScreen:Маркетплейс eSIM"
    "CountrySelectionScreen:Выбор страны"
    "DataPlanSelectionScreen:Выбор тарифа"
    "eSIMPurchaseScreen:Покупка eSIM"
    "eSIMActivationScreen:Активация eSIM"
    "VoiceTranslatorScreen:Голосовой переводчик"
    "TextTranslatorScreen:Текстовый переводчик"
    "CameraTranslatorScreen:Камера-переводчик"
    "TranslationHistoryScreen:История переводов"
    "WaiterLoginScreen:Вход официанта"
    "WaiterTableViewScreen:Обзор столов"
    "WaiterOrdersScreen:Заказы официанта"
    "WaiterOrderDetailsScreen:Детали заказа"
    "WaiterPaymentScreen:Оплата официанта"
    "WaiterStatsScreen:Статистика официанта"
    "WaiterSettingsScreen:Настройки официанта"
    "KitchenDashboardScreen:Панель кухни"
    "KitchenOrderQueueScreen:Очередь заказов"
    "KitchenOrderDetailScreen:Детали заказа кухни"
    "KitchenInventoryScreen:Инвентарь кухни"
    "KitchenStatsScreen:Статистика кухни"
    "AdminDashboardScreen:Админ панель"
    "AdminMenuScreen:Меню админа"
    "AdminOrdersScreen:Заказы админа"
    "AdminStaffScreen:Персонал"
    "AdminAnalyticsScreen:Аналитика"
    "AdminInventoryScreen:Инвентарь админа"
    "AdminSettingsScreen:Настройки админа"
    "AdminReportsScreen:Отчёты"
    "ConciergeDashboardScreen:Панель консьержа"
    "ConciergeRequestsScreen:Запросы консьержа"
    "ConciergeChatScreen:Чат консьержа"
    "ConciergeServicesScreen:Услуги консьержа"
    "HousekeepingTasksScreen:Задачи уборки"
    "RoomStatusScreen:Статус номеров"
    "CleaningChecklistScreen:Чеклист уборки"
    "HousekeepingReportScreen:Отчёт уборки"
    "RoomServiceMenuScreen:Меню рум-сервиса"
    "RoomServiceOrdersScreen:Заказы рум-сервиса"
)

# Генерируем каждый экран
for screen_data in "${SCREENS[@]}"; do
    IFS=':' read -r screen_name screen_title <<< "$screen_data"
    
    # Проверяем, существует ли уже файл
    if [ -f "screens/$screen_name.js" ]; then
        echo "✅ $screen_name.js уже существует"
    else
        echo "📝 Создаю $screen_name.js..."
        
        # Создаём базовый шаблон экрана
        cat > "screens/$screen_name.js" << EOF
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';

export default function $screen_name({ navigation }) {
  const [loading, setLoading] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>$screen_title</Text>
        
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#10B981" style={styles.loader} />
        ) : (
          <View style={styles.mainContent}>
            <Text style={styles.title}>$screen_title</Text>
            <Text style={styles.subtitle}>Экран готов к разработке</Text>
            
            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 1000);
              }}
            >
              <Text style={styles.buttonText}>Действие</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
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
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  mainContent: {
    padding: 20,
    alignItems: 'center',
  },
  loader: {
    marginTop: 100,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 40,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
EOF
    fi
done

echo ""
echo "═══════════════════════════════════════════"
echo "   ✅ ГЕНЕРАЦИЯ ЗАВЕРШЕНА!"
echo "═══════════════════════════════════════════"

# Считаем сколько экранов создано
total_screens=$(ls screens/*.js 2>/dev/null | wc -l)
echo ""
echo "📊 Статистика:"
echo "   Всего экранов: $total_screens"
echo "   Основные экраны: 5"
echo "   Дополнительные: $((total_screens - 5))"
echo ""
echo "🚀 Теперь перезапустите приложение:"
echo "   npx expo start --clear"