#!/bin/bash
# Архивация старых экранов OneMomentClean
echo "📦 Архивирую старые 80 экранов..."

SOURCE="/Users/whysophie/Desktop/OneMomentClean/screens"
BACKUP="/Users/whysophie/Desktop/81_screens_backup"
DATE=$(date +%Y%m%d_%H%M%S)

# Копируем с сохранением структуры
cp -r "$SOURCE" "$BACKUP/screens_$DATE"

# Создаем README для архива
cat > "$BACKUP/README.md" << EOF
# 📦 Архив 81 экранов OneMomentClean

**Дата архивации:** $DATE
**Количество экранов:** 80
**Источник:** OneMomentClean/screens

## Причина архивации:
Переход на новую модульную архитектуру с 45 HTML-based экранами

## Структура:
- screens_$DATE/ - оригинальные 80 экранов
- Новая структура в OneMomentClean/apps/

## Восстановление:
cp -r screens_$DATE /Users/whysophie/Desktop/OneMomentClean/screens
EOF

echo "✅ Архивация завершена в $BACKUP/screens_$DATE"
echo "📊 Сохранено $(ls -1 "$SOURCE"/*.js | wc -l) файлов"
