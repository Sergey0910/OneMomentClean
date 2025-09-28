#!/bin/bash
# Создание полной структуры проекта OneMomentClean

echo "🏗️ Создаю новую модульную структуру..."

BASE="/Users/whysophie/Desktop/OneMomentClean"

# Создаем структуру apps
mkdir -p "$BASE/apps/guest-app/src/modules/core"
mkdir -p "$BASE/apps/guest-app/src/modules/restaurant"
mkdir -p "$BASE/apps/guest-app/src/modules/hotel"
mkdir -p "$BASE/apps/guest-app/src/modules/esim"
mkdir -p "$BASE/apps/guest-app/src/modules/translator"

# Будущие приложения
mkdir -p "$BASE/apps/waiter-app"
mkdir -p "$BASE/apps/kitchen-app"
mkdir -p "$BASE/apps/admin-app"
mkdir -p "$BASE/apps/concierge-app"
mkdir -p "$BASE/apps/housekeeping-app"
mkdir -p "$BASE/apps/room-service-app"

# Packages для общего кода
mkdir -p "$BASE/packages/shared-ui/components"
mkdir -p "$BASE/packages/shared-ui/themes"
mkdir -p "$BASE/packages/module-federation"
mkdir -p "$BASE/packages/api-client"
mkdir -p "$BASE/packages/utils"

# Документация
mkdir -p "$BASE/docs"

# Переименовываем старую папку screens
if [ -d "$BASE/screens" ]; then
    mv "$BASE/screens" "$BASE/screens-old"
    echo "✅ Старая папка screens переименована в screens-old"
fi

echo "✅ Структура создана!"
echo ""
echo "📁 Структура проекта:"
echo "apps/"
echo "  ├── guest-app/        (45 экранов)"
echo "  │   └── src/modules/"
echo "  │       ├── core/     (001-004)"
echo "  │       ├── restaurant/ (005-017)"
echo "  │       ├── hotel/    (033-042)"
echo "  │       ├── esim/     (044-047)"
echo "  │       └── translator/ (048-052)"
echo "  ├── waiter-app/"
echo "  ├── kitchen-app/"
echo "  └── ..."
echo "packages/"
echo "  ├── shared-ui/"
echo "  ├── module-federation/"
echo "  └── api-client/"
