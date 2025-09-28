#!/bin/bash

# 🚀 OneMoment GitHub Setup Script
# Настройка и публикация проекта на GitHub

echo "═══════════════════════════════════════════════════"
echo "🚀 OneMoment GitHub Setup"
echo "═══════════════════════════════════════════════════"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}📝 Инициализация Git...${NC}"
    git init
    echo -e "${GREEN}✓ Git инициализирован${NC}"
fi

# Configure git
echo ""
echo -e "${YELLOW}⚙️ Настройка Git...${NC}"
git config user.name "whysophie"
git config user.email "sophie@onemoment.app"

# Add all files
echo ""
echo -e "${YELLOW}📦 Добавление файлов...${NC}"
git add .
echo -e "${GREEN}✓ Файлы добавлены${NC}"

# Create initial commit
echo ""
echo -e "${YELLOW}💾 Создание первого коммита...${NC}"
git commit -m "🚀 Initial commit: OneMoment SuperApp

- 45 screens based on HTML designs
- Modular architecture with Re.Pack
- 4 color themes for different modules
- Restaurant, Hotel, eSIM, Translator modules
- React Native + TypeScript"

echo -e "${GREEN}✓ Коммит создан${NC}"

# Check if remote exists
if git remote | grep -q 'origin'; then
    echo -e "${YELLOW}Remote 'origin' уже существует${NC}"
else
    echo ""
    echo -e "${YELLOW}🔗 Добавление GitHub remote...${NC}"
    echo "Введите URL вашего GitHub репозитория:"
    echo "(например: git@github.com:whysophie/OneMomentSuperApp.git)"
    read -p "URL: " REPO_URL
    
    git remote add origin $REPO_URL
    echo -e "${GREEN}✓ Remote добавлен${NC}"
fi

# Push to GitHub
echo ""
echo -e "${YELLOW}🚀 Отправка на GitHub...${NC}"
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ УСПЕШНО ОПУБЛИКОВАНО НА GITHUB!${NC}"
    echo ""
    echo "📱 Ваш репозиторий:"
    git remote -v | grep origin | head -1 | awk '{print $2}'
else
    echo ""
    echo -e "${RED}❌ Ошибка при публикации${NC}"
    echo ""
    echo "Возможные решения:"
    echo "1. Создайте репозиторий на github.com/new"
    echo "2. Проверьте SSH ключи: ssh -T git@github.com"
    echo "3. Используйте HTTPS вместо SSH:"
    echo "   git remote set-url origin https://github.com/whysophie/OneMomentSuperApp.git"
fi

echo ""
echo "═══════════════════════════════════════════════════"
