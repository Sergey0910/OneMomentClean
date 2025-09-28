// Управление авторизацией и сессией с поддержкой Web
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isWeb } from './platform';

const AUTH_KEY = '@OneMoment:auth';
const USER_KEY = '@OneMoment:user';

// Fallback для веб-версии
const storage = {
  async setItem(key, value) {
    if (isWeb) {
      localStorage.setItem(key, value);
      return;
    }
    return AsyncStorage.setItem(key, value);
  },
  
  async getItem(key) {
    if (isWeb) {
      return localStorage.getItem(key);
    }
    return AsyncStorage.getItem(key);
  },
  
  async removeItem(key) {
    if (isWeb) {
      localStorage.removeItem(key);
      return;
    }
    return AsyncStorage.removeItem(key);
  }
};

export const AuthManager = {
  // Сохранить данные авторизации
  async saveAuth(phoneNumber, token = 'demo-token') {
    try {
      const authData = {
        phone: phoneNumber,
        token: token,
        timestamp: Date.now(),
        isAuthenticated: true
      };
      
      await storage.setItem(AUTH_KEY, JSON.stringify(authData));
      await storage.setItem(USER_KEY, JSON.stringify({
        phone: phoneNumber,
        name: 'Пользователь',
        createdAt: Date.now()
      }));
      
      return true;
    } catch (error) {
      console.error('Error saving auth:', error);
      return false;
    }
  },

  // Проверить авторизацию
  async checkAuth() {
    try {
      const authData = await storage.getItem(AUTH_KEY);
      
      if (!authData) {
        return { isAuthenticated: false };
      }
      
      const parsed = JSON.parse(authData);
      
      // Проверяем что токен не старше 30 дней
      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      const isExpired = Date.now() - parsed.timestamp > thirtyDays;
      
      if (isExpired) {
        await this.logout();
        return { isAuthenticated: false };
      }
      
      return {
        isAuthenticated: true,
        phone: parsed.phone,
        token: parsed.token
      };
    } catch (error) {
      console.error('Error checking auth:', error);
      return { isAuthenticated: false };
    }
  },

  // Получить данные пользователя
  async getUser() {
    try {
      const userData = await storage.getItem(USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  // Выйти из аккаунта
  async logout() {
    try {
      await storage.removeItem(AUTH_KEY);
      await storage.removeItem(USER_KEY);
      return true;
    } catch (error) {
      console.error('Error logging out:', error);
      return false;
    }
  },

  // Обновить токен (для refresh token)
  async refreshToken() {
    try {
      const authData = await storage.getItem(AUTH_KEY);
      if (!authData) return false;
      
      const parsed = JSON.parse(authData);
      parsed.timestamp = Date.now();
      
      await storage.setItem(AUTH_KEY, JSON.stringify(parsed));
      return true;
    } catch (error) {
      console.error('Error refreshing token:', error);
      return false;
    }
  }
};

export default AuthManager;