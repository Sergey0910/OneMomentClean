// 🎯 API Client для OneMoment SuperApp
// Используется в React Native приложении

import PocketBase from 'pocketbase';

// Инициализация клиента
export const pb = new PocketBase('http://127.0.0.1:8090');

// Автоматическое сохранение токена
pb.authStore.onChange((token) => {
  console.log('Auth token updated:', !!token);
});

// ============= RESTAURANTS API =============

export const RestaurantsAPI = {
  // Получить все рестораны
  async getAll() {
    try {
      const records = await pb.collection('restaurants').getList(1, 50, {
        filter: 'is_active = true',
        sort: '-rating'
      });
      return records.items;
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      return [];
    }
  },

  // Получить один ресторан
  async getById(id: string) {
    return await pb.collection('restaurants').getOne(id);
  },

  // Поиск ресторанов
  async search(query: string) {
    return await pb.collection('restaurants').getList(1, 20, {
      filter: `name ~ "${query}" || description ~ "${query}"`,
      sort: '-rating'
    });
  }
};

// ============= MENU API =============

export const menuAPI = {
  // Получить все блюда
  async getAllItems() {
    try {
      const records = await pb.collection('menu_items').getList(1, 100, {
        filter: 'is_available = true',
        sort: 'category,name'
      });
      return records.items;
    } catch (error) {
      console.error('Error fetching menu items:', error);
      return [];
    }
  },

  // Получить блюда по категории
  async getByCategory(category: string) {
    return await pb.collection('menu_items').getList(1, 50, {
      filter: `category = "${category}" && is_available = true`
    });
  },

  // Получить блюда по категории (для совместимости)
  async getMenuItems(categoryId: string) {
    return await this.getByCategory(categoryId);
  },

  // Получить одно блюдо
  async getItemById(id: string) {
    return await pb.collection('menu_items').getOne(id);
  },

  // Поиск блюд
  async searchItems(query: string) {
    return await pb.collection('menu_items').getList(1, 20, {
      filter: `(name ~ "${query}" || description ~ "${query}") && is_available = true`
    });
  }
};

// Алиас для совместимости
export const MenuAPI = menuAPI;

// ============= ORDERS API =============

export const orderAPI = {
  // Создать новый заказ
  async create(orderData: any) {
    return await pb.collection('orders').create({
      ...orderData,
      status: 'pending',
      created: new Date().toISOString()
    });
  },

  // Создать заказ (алиас для совместимости)
  async createOrder(orderData: any) {
    return await this.create(orderData);
  },

  // Получить заказ по ID
  async getById(id: string) {
    return await pb.collection('orders').getOne(id);
  },

  // Получить заказы пользователя
  async getUserOrders(userId: string) {
    return await pb.collection('orders').getList(1, 50, {
      filter: `user = "${userId}"`,
      sort: '-created'
    });
  },

  // Обновить статус заказа
  async updateStatus(orderId: string, status: string) {
    return await pb.collection('orders').update(orderId, { status });
  },

  // Отслеживание заказа в реальном времени
  subscribeToOrder(orderId: string, callback: (data: any) => void) {
    return pb.collection('orders').subscribe(orderId, (e) => {
      callback(e.record);
    });
  }
};

// Алиас для совместимости
export const OrdersAPI = orderAPI;

// ============= AUTH API =============

export const AuthAPI = {
  // Регистрация по телефону
  async registerWithPhone(phone: string, name: string) {
    // В реальном приложении здесь будет SMS верификация
    return await pb.collection('users').create({
      phone,
      name,
      username: phone.replace(/\+/g, ''),
      password: 'temp_password_' + Date.now(),
      passwordConfirm: 'temp_password_' + Date.now()
    });
  },

  // Вход по телефону (с OTP в продакшене)
  async loginWithPhone(phone: string, otp: string = '123456') {
    // Временная заглушка - в продакшене будет реальная OTP проверка
    const users = await pb.collection('users').getList(1, 1, {
      filter: `phone = "${phone}"`
    });
    
    if (users.items.length > 0) {
      // Имитация успешного входа
      return { 
        token: 'fake_token_' + Date.now(), 
        user: users.items[0] 
      };
    }
    throw new Error('User not found');
  },

  // Выход
  logout() {
    pb.authStore.clear();
  },

  // Текущий пользователь
  getCurrentUser() {
    return pb.authStore.model;
  }
};

// ============= REAL-TIME UPDATES =============

export const RealTime = {
  // Подписка на обновления меню
  subscribeToMenu(callback: (data: any) => void) {
    return pb.collection('menu_items').subscribe('*', (e) => {
      callback(e.action, e.record);
    });
  },

  // Подписка на статус столика
  subscribeToTable(tableId: string, callback: (data: any) => void) {
    return pb.collection('tables').subscribe(tableId, (e) => {
      callback(e.record);
    });
  },

  // Отписаться от всех обновлений
  unsubscribeAll() {
    pb.collection('menu_items').unsubscribe();
    pb.collection('orders').unsubscribe();
    pb.collection('tables').unsubscribe();
  }
};

// ============= HELPERS =============

export const Helpers = {
  // Форматирование цены
  formatPrice(price: number) {
    return `${price} AED`;
  },

  // Получить URL изображения
  getImageUrl(record: any, filename: string) {
    if (!filename) return null;
    return pb.files.getUrl(record, filename);
  },

  // Проверка подключения
  async checkConnection() {
    try {
      await pb.health.check();
      return true;
    } catch {
      return false;
    }
  }
};

// Экспорт по умолчанию
export default {
  pb,
  RestaurantsAPI,
  MenuAPI,
  OrdersAPI,
  AuthAPI,
  RealTime,
  Helpers
};
