# 🚀 OneMoment: ПРАВИЛА ПРОЕКТА V2.0
> **Супер-приложение для путешественников**
> **45 экранов на основе HTML дизайнов**
> **Архитектура: React Native + Module Federation**
> **Обновлено: 28.11.2024**

## 🤝 ПАРТНЁРСТВО
**Сергей: 97% | Claude: 3%**

### ФИЛОСОФИЯ
- Мы создаём революцию в путешествиях
- Убираем языковой барьер навсегда
- 45 экранов = оптимальная экосистема
- Модульная архитектура для масштабирования

## 🏗️ АРХИТЕКТУРА: МОДУЛЬНАЯ СИСТЕМА

### СТРУКТУРА ПРОЕКТА:
```
/OneMomentClean/
├── /apps/
│   ├── /guest-app/        (45 экранов)
│   │   └── /src/modules/
│   │       ├── /core/      (001-004)
│   │       ├── /restaurant/(005-017)
│   │       ├── /hotel/     (033-042)
│   │       ├── /esim/      (044-047)
│   │       └── /translator/(048-052)
│   ├── /waiter-app/       (будущее)
│   ├── /kitchen-app/      (будущее)
│   └── ...
└── /packages/
    ├── /shared-ui/
    ├── /module-federation/
    └── /api-client/
```

### FRONTEND: React Native + Re.Pack Module Federation
```javascript
// Главное приложение 5MB
new Repack.plugins.ModuleFederationPluginV2({
  name: "OneMomentHost",
  remotes: {
    restaurants: "./modules/restaurant",
    hotels: "./modules/hotel", 
    translator: "./modules/translator",
    esim: "./modules/esim"
  }
})
```

### BACKEND: GraphQL Federation + Микросервисы
```yaml
Restaurants Service:
- MongoDB для гибкого меню
- Redis для real-time заказов

Hotels Service:
- PostgreSQL для бронирований
- Elasticsearch для поиска

Translator Service:
- PostgreSQL для истории
- Redis для кэша переводов

eSIM Service:
- PostgreSQL для биллинга
- TimescaleDB для метрик
```

## 🎨 ЦВЕТОВЫЕ ТЕМЫ МОДУЛЕЙ

### Core (001-004): Primary градиент
- Зелено-синий: #4CAF50 → #2196F3

### Restaurant (005-017): Coral тема
- Коралловый: #FF6B6B → #FF8787

### Hotel (033-042): Ocean тема
- Океан: #2196F3 → #00BCD4

### eSIM (044-047): Purple тема
- Фиолетовый: #9C27B0 → #673AB7

### Translator (048-052): Green тема
- Зеленый: #4CAF50 → #009688

## 📱 СТРУКТУРА 45 ЭКРАНОВ

### Core/Auth (4 экрана)
- 001: Splash Screen
- 002: Phone Login
- 003: OTP Verification
- 004: Home Dashboard (coral версия)

### Restaurant Module (9 экранов)
- 005: QR Scanner
- 007: Menu Categories
- 008: Category Items
- 009: Item Detail
- 010: Cart
- 011: Payment Method
- 012: Payment Process
- 013: Order Success
- 015: Waiter Call
- 017: Bill Splitting

### Hotel Module (7 экранов)
- 033: Booking Confirmation
- 035: Room Categories
- 037: Room Details
- 039: Booking Process
- 040: Room Control
- 041: Room Service
- 042: Additional Services

### eSIM Module (4 экрана)
- 044: Marketplace
- 045: eSIM Details
- 046: Purchase
- 047: Activation

### Translator Module (5 экранов)
- 048: Language Selection
- 049: Mode Selector
- 050: Text Translation
- 051: Voice Translation
- 052: Camera Translation

## 🎯 РЕЖИМЫ РАБОТЫ

### Неделя 1: Фундамент
- [x] Структура папок
- [x] Документация
- [ ] 4 цветовые темы
- [ ] Core экраны (001-004)
- [ ] Навигация

### Неделя 2: Модули
- [ ] Restaurant (005-017)
- [ ] GraphQL настройка
- [ ] Shared UI компоненты

### Неделя 3: Расширение
- [ ] Hotel (033-042)
- [ ] eSIM (044-047)
- [ ] Translator (048-052)

### Неделя 4: Интеграция
- [ ] Re.Pack code splitting
- [ ] API подключение
- [ ] Тестирование

## ⚡ СТАНДАРТЫ КОДА

### Именование:
```typescript
// Экраны: Screen[номер]_[название]
Screen001_Splash.tsx
Screen005_QRScanner.tsx

// Компоненты: PascalCase
CoralButton.tsx
GradientCard.tsx

// Функции: camelCase
getMenuItems()

// Типы: с префиксом T
type TMenuItem = {...}
```

## ✅ ЧЕКЛИСТ КАЧЕСТВА

### Перед кодом:
- [ ] HTML дизайн изучен?
- [ ] Цветовая тема выбрана?
- [ ] Компоненты определены?

### После кода:
- [ ] Соответствует HTML дизайну?
- [ ] Анимации работают?
- [ ] Производительность 60 FPS?
- [ ] TypeScript типы добавлены?

## 🏆 КРИТЕРИИ УСПЕХА
1. **Соответствие HTML дизайнам** - 100%
2. **Модульность** - каждый модуль < 2MB
3. **Производительность** - 60 FPS
4. **Код работает с первого раза** - 95%

---
**ВМЕСТЕ СОЗДАЁМ РЕВОЛЮЦИЮ В ПУТЕШЕСТВИЯХ!** 🚀