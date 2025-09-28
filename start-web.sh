#!/bin/bash

echo "╔════════════════════════════════════════════╗"
echo "║   🌐 ЗАПУСК WEB ВЕРСИИ OneMoment          ║"  
echo "╚════════════════════════════════════════════╝"
echo ""

# Проверяем и устанавливаем expo-cli если нужно
if ! command -v expo &> /dev/null; then
    echo "📦 Устанавливаю Expo CLI..."
    npm install -g expo-cli
fi

# Переходим в папку проекта
cd /Users/whysophie/Desktop/OneMomentClean

# Очищаем кэш
echo "🧹 Очищаю кэш..."
rm -rf .expo
rm -rf node_modules/.cache
npx expo start --clear --web

echo ""
echo "═══════════════════════════════════════════"
echo "   ✅ WEB ВЕРСИЯ ЗАПУЩЕНА!"
echo "═══════════════════════════════════════════"
echo ""
echo "🌐 Откройте в браузере:"
echo "   http://localhost:19006"
echo ""
echo "📱 Для мобильной версии:"
echo "   Нажмите 'a' для Android"
echo "   Нажмите 'i' для iOS"
echo ""
echo "💡 Особенности веб-версии:"
echo "   • Адаптивный дизайн 428px (iPhone)"
echo "   • Работают все анимации"
echo "   • Поддержка клавиатуры и мыши"
echo "   • Кросс-браузерная совместимость"