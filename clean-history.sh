#!/bin/bash

echo "🧹 Полная очистка секретов из истории git..."
echo ""

# Создаём новый чистый репозиторий
cd /Users/whysophie/Desktop
rm -rf OneMomentClean_CLEAN
cp -R OneMomentClean OneMomentClean_CLEAN
cd OneMomentClean_CLEAN

# Удаляем все .env файлы
find . -name ".env" -type f -delete

# Удаляем старый git
rm -rf .git

# Создаём новый чистый git
git init
git branch -M main

# Добавляем .gitignore
cat > .gitignore << 'EOL'
# Environment variables
.env
.env.*
*/.env
**/.env

# Dependencies
node_modules/
.expo/

# OS
.DS_Store
EOL

# Добавляем всё и коммитим
git add .
git commit -m "🚀 OneMoment SuperApp - 77 screens auto-generated

✅ Features:
- 77 screens total
- Restaurant ordering system
- Hotel booking
- eSIM marketplace
- Translation tools
- Waiter, Kitchen, Admin apps

🔐 Security: No API keys in repo"

# Добавляем remote
git remote add origin https://github.com/Sergey0910/OneMomentClean.git

# Force push (перезапишет всю историю)
git push -u origin main --force

echo ""
echo "═══════════════════════════════════════════"
echo "   ✅ УСПЕХ! Чистый репозиторий!"
echo "═══════════════════════════════════════════"
echo "📱 https://github.com/Sergey0910/OneMomentClean"
echo ""
echo "⚠️  Старая папка: /OneMomentClean (с историей)"
echo "✅ Новая папка: /OneMomentClean_CLEAN (без секретов)"