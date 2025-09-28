#!/bin/bash

# 🚀 Quick Git Push для OneMoment
# Быстрая публикация всех изменений

echo "═══════════════════════════════════════════════════"
echo "🚀 OneMoment - Публикация на GitHub"
echo "📦 Repository: github.com/Sergey0910/OneMomentClean"
echo "═══════════════════════════════════════════════════"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

# Добавляем все новые файлы
echo ""
echo -e "${YELLOW}📝 Добавление всех файлов...${NC}"
git add .

# Показываем что будет закоммичено
echo ""
echo -e "${CYAN}📊 Файлы для коммита:${NC}"
git status --short

# Создаем коммит
echo ""
echo -e "${YELLOW}💾 Создание коммита...${NC}"
git commit -m "🚀 Modular Architecture v2.0: 45 screens, 4 themes, Re.Pack ready

✨ NEW FEATURES:
- Modular structure: apps/ and packages/
- 4 color themes: Core, Restaurant, Hotel, eSIM, Translator
- 45 screens based on HTML designs
- Re.Pack Module Federation ready
- Shared UI components library

📁 STRUCTURE:
- apps/guest-app/ - Main application (45 screens)
- packages/shared-ui/ - Reusable components and themes
- docs/ - Complete documentation

🎨 THEMES:
- Core: Green-Blue gradient
- Restaurant: Coral palette
- Hotel: Ocean palette
- eSIM: Purple Tech palette
- Translator: Emerald palette

📱 MODULES:
- Core/Auth: screens 001-004
- Restaurant: screens 005-017
- Hotel: screens 033-042
- eSIM: screens 044-047
- Translator: screens 048-052

🔧 TECH STACK:
- React Native 0.72
- TypeScript support
- Module Federation (Re.Pack)
- GraphQL ready"

# Отправляем на GitHub
echo ""
echo -e "${YELLOW}🚀 Отправка на GitHub...${NC}"
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}✅ УСПЕШНО ОПУБЛИКОВАНО!${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
    echo ""
    echo "📱 Ваш проект доступен по адресу:"
    echo "   https://github.com/Sergey0910/OneMomentClean"
    echo ""
    echo "🎯 Что дальше:"
    echo "   1. Проверьте изменения на GitHub"
    echo "   2. Создайте Issues для задач"
    echo "   3. Настройте GitHub Actions для CI/CD"
    echo ""
else
    echo ""
    echo -e "${RED}❌ Ошибка при публикации${NC}"
    echo "Попробуйте: git push --force origin main"
fi
