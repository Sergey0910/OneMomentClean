#!/bin/bash

echo "╔════════════════════════════════════════════╗"
echo "║   🌐 ОТКРЫВАЮ ГАЛЕРЕЮ МАКЕТОВ              ║"
echo "╚════════════════════════════════════════════╝"
echo ""

cd /Users/whysophie/Desktop/OneMomentClean/mockups

# Пытаемся найти свободный порт
PORT=8888
while lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null ; do
    echo "❌ Порт $PORT занят, пробую следующий..."
    PORT=$((PORT + 1))
done

echo "✅ Найден свободный порт: $PORT"
echo ""

# Запускаем сервер
echo "🚀 Запускаю веб-сервер..."
echo "📱 Откройте в браузере: http://localhost:$PORT/gallery.html"
echo ""
echo "💡 Для остановки нажмите Ctrl+C"
echo ""

# Автоматически открываем браузер
open "http://localhost:$PORT/gallery.html" &

# Запускаем Python сервер
python3 -m http.server $PORT