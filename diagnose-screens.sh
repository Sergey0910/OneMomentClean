#!/bin/bash

echo "╔════════════════════════════════════════════╗"
echo "║   🔍 ДИАГНОСТИКА 77 ЭКРАНОВ OneMoment      ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# Проверяем разные папки где могут быть экраны
echo "📁 Проверяю папки с экранами..."
echo ""

# Папка 1: OneMomentClean
if [ -d "/Users/whysophie/Desktop/OneMomentClean/screens" ]; then
    count1=$(ls /Users/whysophie/Desktop/OneMomentClean/screens/*.js 2>/dev/null | wc -l)
    echo "✅ OneMomentClean/screens: $count1 экранов"
    if [ $count1 -gt 5 ]; then
        echo "   Первые 10 экранов:"
        ls /Users/whysophie/Desktop/OneMomentClean/screens/*.js 2>/dev/null | head -10 | sed 's/.*\//    - /'
    fi
else
    echo "❌ OneMomentClean/screens: папка не найдена"
fi

echo ""

# Папка 2: OneMomentClean_CLEAN
if [ -d "/Users/whysophie/Desktop/OneMomentClean_CLEAN/screens" ]; then
    count2=$(ls /Users/whysophie/Desktop/OneMomentClean_CLEAN/screens/*.js 2>/dev/null | wc -l)
    echo "✅ OneMomentClean_CLEAN/screens: $count2 экранов"
    if [ $count2 -gt 5 ]; then
        echo "   Первые 10 экранов:"
        ls /Users/whysophie/Desktop/OneMomentClean_CLEAN/screens/*.js 2>/dev/null | head -10 | sed 's/.*\//    - /'
    fi
else
    echo "❌ OneMomentClean_CLEAN/screens: папка не найдена"
fi

echo ""

# Папка 3: n8n-automation генерированные
if [ -d "/Users/whysophie/Desktop/OneMomentClean/n8n-automation/generated" ]; then
    count3=$(ls /Users/whysophie/Desktop/OneMomentClean/n8n-automation/generated/*.js 2>/dev/null | wc -l)
    echo "✅ n8n-automation/generated: $count3 экранов"
else
    echo "❌ n8n-automation/generated: папка не найдена"
fi

echo ""

# Проверяем куда n8n сохранял файлы
echo "🔍 Ищу все JS файлы с Screen в названии..."
find /Users/whysophie/Desktop/OneMomentClean -name "*Screen.js" -type f 2>/dev/null | head -20

echo ""
echo "═══════════════════════════════════════════"
echo "   📋 РЕЗУЛЬТАТ ДИАГНОСТИКИ"
echo "═══════════════════════════════════════════"
echo ""

# Проверяем лог n8n
if [ -f "/Users/whysophie/Desktop/OneMomentClean/n8n-automation/generation.log" ]; then
    echo "📜 Лог генерации найден:"
    tail -20 /Users/whysophie/Desktop/OneMomentClean/n8n-automation/generation.log
else
    echo "⚠️  Лог генерации не найден"
fi

echo ""
echo "🚨 ВЕРОЯТНАЯ ПРИЧИНА:"
echo "n8n генерировал экраны, но они не были сохранены в screens/"
echo ""
echo "🔧 РЕШЕНИЕ:"
echo "1. Найти где n8n сохранил файлы"
echo "2. Скопировать их в screens/"
echo "3. Или запустить генерацию заново"