#!/bin/bash

echo "🔄 Перезапускаю OneMoment с новыми экранами..."
echo ""

cd /Users/whysophie/Desktop/OneMomentClean

# Убиваем старый процесс Expo
echo "⏹️  Останавливаю старое приложение..."
pkill -f expo || true
pkill -f metro || true

# Очищаем кэш
echo "🧹 Очищаю кэш..."
rm -rf .expo
rm -rf node_modules/.cache
npx expo start --clear &

echo ""
echo "✅ Приложение перезапущено!"
echo ""
echo "📱 Что проверить:"
echo "1. Главный экран должен показать 4 модуля"
echo "2. Кнопка QR SCAN должна открыть сканер"
echo "3. После сканирования - переход в меню"
echo ""
echo "Если всё ещё проблема, выполните:"
echo "cd /Users/whysophie/Desktop/OneMomentClean_CLEAN"
echo "npm install"
echo "npm start"