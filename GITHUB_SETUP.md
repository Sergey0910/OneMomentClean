# 🚀 GitHub Quick Setup для OneMoment

## Вариант 1: Автоматическая настройка

```bash
# Запустите скрипт
chmod +x setup-github.sh
./setup-github.sh
```

## Вариант 2: Ручная настройка

### 1. Создайте репозиторий на GitHub
- Идите на https://github.com/new
- Название: `OneMomentSuperApp`
- Описание: `Revolutionary travel app with 45 screens`
- Public репозиторий
- НЕ добавляйте README, .gitignore или License

### 2. В терминале выполните:
```bash
cd /Users/whysophie/Desktop/OneMomentClean

# Инициализация
git init
git add .
git commit -m "Initial commit: OneMoment SuperApp"

# Подключение к GitHub
git remote add origin git@github.com:whysophie/OneMomentSuperApp.git
git branch -M main
git push -u origin main
```

## Вариант 3: GitHub CLI

```bash
# Установка GitHub CLI (если нет)
brew install gh

# Авторизация
gh auth login

# Создание и публикация
gh repo create OneMomentSuperApp --public --source=. --push
```

## 🔧 Если возникли проблемы:

### Проблема с SSH:
```bash
# Генерация SSH ключа
ssh-keygen -t ed25519 -C "your-email@example.com"

# Добавление к ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Копирование ключа
pbcopy < ~/.ssh/id_ed25519.pub
# Вставьте на github.com/settings/keys
```

### Проблема с авторизацией:
```bash
# Используйте HTTPS с токеном
git remote set-url origin https://github.com/whysophie/OneMomentSuperApp.git

# При push введите:
# Username: whysophie
# Password: [ваш GitHub токен]
```

## 📊 Структура репозитория:

```
OneMomentSuperApp/
├── apps/
│   └── guest-app/      # 45 экранов
├── packages/
│   └── shared-ui/      # UI компоненты и темы
├── docs/               # Документация
├── README.md           # Описание проекта
└── .gitignore          # Игнорируемые файлы
```

## 🎯 После публикации:

1. Добавьте README бейджи
2. Настройте GitHub Actions для CI/CD
3. Включите GitHub Pages для документации
4. Добавьте Issues для задач
5. Создайте Project board для управления

---

**Готово!** Ваш проект будет доступен по адресу:
`https://github.com/whysophie/OneMomentSuperApp`
