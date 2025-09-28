#!/bin/bash

# 🔐 Удаление секретов и очистка истории

echo "═══════════════════════════════════════════════════"
echo "🔐 Удаление секретов из проекта"
echo "═══════════════════════════════════════════════════"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo ""
echo -e "${YELLOW}📝 Удаление файлов с секретами...${NC}"

# Удаляем файлы с секретами
rm -rf n8n-automation/.env
rm -rf n8n/.env
rm -rf n8n-automation/
rm -rf n8n/

echo -e "${GREEN}✓ Файлы удалены${NC}"

echo ""
echo -e "${YELLOW}📝 Добавление в .gitignore...${NC}"

# Добавляем в .gitignore
cat >> .gitignore << 'EOF'

# Secrets and sensitive data
n8n-automation/
n8n/
*.env
.env.*
**/secrets/
**/credentials/
EOF

echo -e "${GREEN}✓ .gitignore обновлен${NC}"

echo ""
echo -e "${YELLOW}💾 Создание нового коммита...${NC}"

# Коммитим изменения
git add .
git commit -m "🔐 Remove sensitive files and update .gitignore

- Removed n8n-automation folder with API keys
- Removed n8n folder with secrets
- Updated .gitignore to prevent future leaks
- Clean commit without sensitive data"

echo -e "${GREEN}✓ Коммит создан${NC}"

echo ""
echo -e "${YELLOW}🧹 Очистка истории Git...${NC}"

# Создаем новую ветку без истории
git checkout --orphan clean-main
git add .
git commit -m "🚀 Fresh start: Modular Architecture v2.0

✨ FEATURES:
- 45 screens based on HTML designs
- 4 color themes (Core, Restaurant, Hotel, eSIM, Translator)
- Modular architecture with Re.Pack
- Shared UI components library
- Complete documentation

🔐 SECURITY:
- No API keys or secrets
- Clean commit history
- Proper .gitignore

📱 MODULES:
- Core/Auth: screens 001-004
- Restaurant: screens 005-017
- Hotel: screens 033-042
- eSIM: screens 044-047
- Translator: screens 048-052"

echo -e "${GREEN}✓ Чистая история создана${NC}"

echo ""
echo -e "${YELLOW}🚀 Принудительная отправка чистой версии...${NC}"

# Удаляем старую ветку и переименовываем
git branch -D main
git branch -m main

# Принудительно пушим
git push --force origin main

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}✅ УСПЕШНО ОПУБЛИКОВАНО БЕЗ СЕКРЕТОВ!${NC}"
    echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
    echo ""
    echo "📱 Проверьте результат:"
    echo "   https://github.com/Sergey0910/OneMomentClean"
    echo ""
    echo "🔐 Безопасность:"
    echo "   ✓ API ключи удалены"
    echo "   ✓ История очищена"
    echo "   ✓ .gitignore обновлен"
else
    echo ""
    echo -e "${RED}❌ Всё еще есть проблемы${NC}"
    echo ""
    echo "Попробуйте вручную:"
    echo "1. Перейдите на GitHub"
    echo "2. Удалите репозиторий"
    echo "3. Создайте новый с тем же именем"
    echo "4. Запустите этот скрипт снова"
fi
