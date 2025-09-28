#!/bin/bash

# 🔥 Force Push для OneMoment

echo "═══════════════════════════════════════════════════"
echo "⚡ ПРИНУДИТЕЛЬНАЯ ПУБЛИКАЦИЯ"
echo "⚠️  Это перезапишет GitHub вашей версией!"
echo "═══════════════════════════════════════════════════"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo ""
echo -e "${YELLOW}Вы уверены? (y/n)${NC}"
read -r answer

if [ "$answer" = "y" ]; then
    echo -e "${YELLOW}🚀 Принудительная отправка...${NC}"
    git push --force origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ УСПЕШНО ОПУБЛИКОВАНО!${NC}"
        echo ""
        echo "📱 Проверьте результат:"
        echo "   https://github.com/Sergey0910/OneMomentClean"
    fi
else
    echo "Отменено. Используйте merge:"
    echo "  git config pull.rebase false"
    echo "  git pull origin main"
    echo "  git push origin main"
fi
