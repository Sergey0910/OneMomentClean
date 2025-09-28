#!/bin/bash

echo "╔════════════════════════════════════════════╗"
echo "║   🌐 КОПИРУЮ ВСЕ HTML МАКЕТЫ               ║"  
echo "╚════════════════════════════════════════════╝"
echo ""

# Создаём папку для макетов
mkdir -p /Users/whysophie/Desktop/OneMomentClean/mockups

# Копируем все HTML файлы из старого проекта
echo "📂 Копирую HTML файлы..."
cp /Users/whysophie/Desktop/OneMomentSuperApp/screens/*.html /Users/whysophie/Desktop/OneMomentClean/mockups/

# Создаём улучшенный index.html
cat > /Users/whysophie/Desktop/OneMomentClean/mockups/gallery.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🚀 OneMoment - Все 81 экран</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
            background: #0f0f0f;
            color: white;
            overflow-x: hidden;
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 60px 20px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .header::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
            animation: shine 3s infinite;
        }
        
        @keyframes shine {
            0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
            100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
        
        h1 {
            font-size: 3em;
            margin-bottom: 10px;
            position: relative;
        }
        
        .subtitle {
            font-size: 1.2em;
            opacity: 0.9;
        }
        
        .stats {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin-top: 30px;
        }
        
        .stat {
            text-align: center;
        }
        
        .stat-value {
            font-size: 2em;
            font-weight: bold;
        }
        
        .stat-label {
            font-size: 0.9em;
            opacity: 0.8;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        
        .modules {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            margin-bottom: 60px;
        }
        
        .module-card {
            background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
            border-radius: 20px;
            padding: 30px;
            border: 1px solid #333;
            transition: all 0.3s;
            cursor: pointer;
            position: relative;
            overflow: hidden;
        }
        
        .module-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #667eea, #764ba2);
        }
        
        .module-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
        }
        
        .module-icon {
            font-size: 3em;
            margin-bottom: 15px;
        }
        
        .module-title {
            font-size: 1.5em;
            margin-bottom: 10px;
            color: #fff;
        }
        
        .module-desc {
            color: #999;
            margin-bottom: 20px;
        }
        
        .module-link {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 10px;
            transition: transform 0.2s;
        }
        
        .module-link:hover {
            transform: scale(1.05);
        }
        
        .screen-count {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(102, 126, 234, 0.2);
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.9em;
        }
        
        .preview-section {
            margin: 60px 0;
        }
        
        .preview-title {
            font-size: 2em;
            margin-bottom: 30px;
            text-align: center;
        }
        
        .preview-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
        }
        
        .preview-item {
            background: #1a1a1a;
            border-radius: 12px;
            padding: 15px;
            text-align: center;
            transition: all 0.3s;
            border: 1px solid #333;
        }
        
        .preview-item:hover {
            background: #2a2a2a;
            border-color: #667eea;
        }
        
        .live-demo-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: bold;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        
        .footer {
            text-align: center;
            padding: 40px;
            border-top: 1px solid #333;
            margin-top: 80px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🚀 OneMoment SuperApp</h1>
        <p class="subtitle">Революционная платформа для путешественников</p>
        <div class="stats">
            <div class="stat">
                <div class="stat-value">81</div>
                <div class="stat-label">экранов</div>
            </div>
            <div class="stat">
                <div class="stat-value">7</div>
                <div class="stat-label">приложений</div>
            </div>
            <div class="stat">
                <div class="stat-value"><20MB</div>
                <div class="stat-label">размер</div>
            </div>
        </div>
    </div>

    <div class="container">
        <div class="modules">
            <div class="module-card" onclick="window.open('guest-app-auth-001-004.html', '_blank')">
                <span class="screen-count">4 экрана</span>
                <div class="module-icon">🔐</div>
                <div class="module-title">Авторизация</div>
                <div class="module-desc">Splash, Phone Login, OTP, Home Dashboard</div>
                <a href="guest-app-auth-001-004.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('restaurant-module-005-013.html', '_blank')">
                <span class="screen-count">9 экранов</span>
                <div class="module-icon">🍽️</div>
                <div class="module-title">Ресторан - Основа</div>
                <div class="module-desc">QR Scanner, Menu, Cart, Payment</div>
                <a href="restaurant-module-005-013.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('restaurant-extended-014-032.html', '_blank')">
                <span class="screen-count">19 экранов</span>
                <div class="module-icon">🍕</div>
                <div class="module-title">Ресторан - Расширенный</div>
                <div class="module-desc">Reviews, Loyalty, History, Settings</div>
                <a href="restaurant-extended-014-032.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('hotel-module-033-042.html', '_blank')">
                <span class="screen-count">10 экранов</span>
                <div class="module-icon">🏨</div>
                <div class="module-title">Отели</div>
                <div class="module-desc">Search, Booking, Digital Check-in, Room Key</div>
                <a href="hotel-module-033-042.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('esim-translator-043-051.html', '_blank')">
                <span class="screen-count">9 экранов</span>
                <div class="module-icon">📱</div>
                <div class="module-title">eSIM & Переводчик</div>
                <div class="module-desc">Data Plans, Voice & Text Translation</div>
                <a href="esim-translator-043-051.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('staff-apps-052-071.html', '_blank')">
                <span class="screen-count">20 экранов</span>
                <div class="module-icon">👨‍🍳</div>
                <div class="module-title">Приложения персонала</div>
                <div class="module-desc">Waiter, Kitchen, Admin Dashboard</div>
                <a href="staff-apps-052-071.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('hotel-staff-apps-072-081.html', '_blank')">
                <span class="screen-count">10 экранов</span>
                <div class="module-icon">🛎️</div>
                <div class="module-title">Отельный персонал</div>
                <div class="module-desc">Concierge, Housekeeping, Room Service</div>
                <a href="hotel-staff-apps-072-081.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>

            <div class="module-card" onclick="window.open('index.html', '_blank')">
                <span class="screen-count">Все экраны</span>
                <div class="module-icon">📋</div>
                <div class="module-title">Полный индекс</div>
                <div class="module-desc">Навигация по всем 81 экрану</div>
                <a href="index.html" target="_blank" class="module-link">Посмотреть →</a>
            </div>
        </div>

        <div class="preview-section">
            <h2 class="preview-title">🎯 Ключевые функции</h2>
            <div class="preview-grid">
                <div class="preview-item">
                    <div style="font-size: 2em; margin-bottom: 10px;">💳</div>
                    <div>TON Payments</div>
                </div>
                <div class="preview-item">
                    <div style="font-size: 2em; margin-bottom: 10px;">🌍</div>
                    <div>137 языков</div>
                </div>
                <div class="preview-item">
                    <div style="font-size: 2em; margin-bottom: 10px;">⚡</div>
                    <div>Real-time</div>
                </div>
                <div class="preview-item">
                    <div style="font-size: 2em; margin-bottom: 10px;">🔄</div>
                    <div>Module Federation</div>
                </div>
                <div class="preview-item">
                    <div style="font-size: 2em; margin-bottom: 10px;">📊</div>
                    <div>Analytics</div>
                </div>
                <div class="preview-item">
                    <div style="font-size: 2em; margin-bottom: 10px;">🤖</div>
                    <div>AI Assistant</div>
                </div>
            </div>
        </div>
    </div>

    <a href="../index.html" class="live-demo-btn">
        ▶️ Запустить приложение
    </a>

    <div class="footer">
        <p>© 2025 OneMoment SuperApp</p>
        <p style="margin-top: 10px; font-size: 0.9em;">Created by Sergey (97%) & Claude (3%)</p>
    </div>
</body>
</html>
EOF

# Проверяем что файлы скопированы
echo ""
echo "📊 Проверка файлов:"
ls -la /Users/whysophie/Desktop/OneMomentClean/mockups/*.html | wc -l
echo "HTML файлов скопировано"

echo ""
echo "═══════════════════════════════════════════"
echo "   ✅ ГОТОВО!"
echo "═══════════════════════════════════════════"
echo ""
echo "🌐 СПОСОБЫ ПРОСМОТРА:"
echo ""
echo "1️⃣ ЧЕРЕЗ PYTHON (рекомендуется):"
echo "   cd /Users/whysophie/Desktop/OneMomentClean/mockups"
echo "   python3 -m http.server 8000"
echo "   Откройте: http://localhost:8000/gallery.html"
echo ""
echo "2️⃣ ЧЕРЕЗ NPM:"
echo "   cd /Users/whysophie/Desktop/OneMomentClean/mockups"
echo "   npx serve"
echo "   Откройте указанный URL"
echo ""
echo "3️⃣ ПРЯМО В БРАУЗЕРЕ:"
echo "   open /Users/whysophie/Desktop/OneMomentClean/mockups/gallery.html"
echo ""
echo "📱 ДОСТУПНЫЕ МАКЕТЫ:"
echo "   • Авторизация (001-004)"
echo "   • Ресторан (005-032)"
echo "   • Отели (033-042)"
echo "   • eSIM & Переводчик (043-051)"
echo "   • Персонал (052-081)"