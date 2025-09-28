#!/bin/bash

# 🔄 Синхронизация и публикация OneMoment

echo "═══════════════════════════════════════════════════"
echo "🔄 Синхронизация с GitHub"
echo "═══════════════════════════════════════════════════"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo ""
echo -e "${YELLOW}📥 Получение изменений с GitHub...${NC}"

# Пробуем pull с rebase для чистой истории
git pull --rebase origin main

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Синхронизация успешна${NC}"
    
    echo ""
    echo -e "${YELLOW}🚀 Отправка на GitHub...${NC}"
    git push origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
        echo -e "${GREEN}✅ УСПЕШНО ОПУБЛИКОВАНО!${NC}"
        echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
        echo ""
        echo "📱 Ваш проект:"
        echo "   https://github.com/Sergey0910/OneMomentClean"
    fi
else
    echo ""
    echo -e "${RED}⚠️ Есть конфликты при синхронизации${NC}"
    echo ""
    echo "Варианты решения:"
    echo "1. Решите конфликты вручную, затем:"
    echo "   git add ."
    echo "   git rebase --continue"
    echo "   git push origin main"
    echo ""
    echo "2. Или принудительно отправьте (потеряете изменения на GitHub):"
    echo "   git push --force origin main"
    echo ""
    echo "3. Или отмените rebase и попробуйте merge:"
    echo "   git rebase --abort"
    echo "   git pull origin main"
    echo "   git push origin main"
fi
