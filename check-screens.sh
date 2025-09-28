#!/bin/bash

echo "🔍 Проверяю какие экраны сгенерированы..."
echo ""

# Переходим в папку screens
cd /Users/whysophie/Desktop/OneMomentClean/screens

echo "📱 Найдено экранов:"
ls -la *.js | wc -l

echo ""
echo "📋 Список всех экранов:"
ls *.js | head -20

echo ""
echo "✅ Проверяю основные экраны:"
echo ""

# Проверяем наличие ключевых экранов
files=("HomeScreen.js" "QRScannerScreen.js" "RestaurantMenuScreen.js" "CategoryItemsScreen.js" "ItemDetailScreen.js")

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file - найден"
    else
        echo "❌ $file - отсутствует"
    fi
done

echo ""
echo "🔧 Исправляю package.json для запуска..."
cd ..

# Добавляем main файл если его нет
if ! grep -q '"main"' package.json; then
    echo '"main": "node_modules/expo/AppEntry.js",' >> package.json
fi

echo ""
echo "🚀 Теперь запустите:"
echo "npm start"
echo ""
echo "Если экраны всё ещё не видны, запустите:"
echo "npx expo start --clear"