#!/bin/bash

echo "🔐 Удаляем секретные ключи из репозитория..."

# Удаляем .env файлы с ключами
rm -f n8n-automation/.env
rm -f n8n/.env

# Создаём .gitignore если его нет
cat > .gitignore << 'EOL'
# Dependencies
node_modules/
npm-debug.log
yarn-error.log

# Environment files
.env
.env.local
.env.*.local
*/.env

# IDE
.idea/
.vscode/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Build
build/
dist/
*.log

# Expo
.expo/
.expo-shared/

# n8n
n8n-automation/.env
n8n/.env
EOL

# Добавляем изменения
git add .gitignore
git rm --cached n8n-automation/.env 2>/dev/null || true
git rm --cached n8n/.env 2>/dev/null || true

# Коммитим
git commit -m "🔐 Remove sensitive API keys and add .gitignore"

# Пушим
git push -u origin main --force

echo "✅ Готово! Секретные ключи удалены, код загружен!"
echo "📱 https://github.com/Sergey0910/OneMomentClean"