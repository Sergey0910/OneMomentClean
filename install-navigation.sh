#!/bin/bash

echo "📦 Устанавливаю React Navigation..."
echo ""

cd /Users/whysophie/Desktop/OneMomentClean

# Устанавливаем React Navigation
npm install @react-navigation/native @react-navigation/native-stack

# Устанавливаем зависимости для React Navigation
npm install react-native-screens react-native-safe-area-context

# Для iOS (если нужно)
if [[ "$OSTYPE" == "darwin"* ]]; then
    cd ios && pod install && cd ..
fi

echo ""
echo "✅ React Navigation установлен!"
echo ""
echo "🚀 Перезапускаю приложение..."
npx expo start --clear