#!/usr/bin/env python3
"""
OneMoment Mockups Viewer
Простой веб-сервер для просмотра HTML макетов
"""

import http.server
import socketserver
import webbrowser
import os

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

os.chdir('/Users/whysophie/Desktop/OneMomentClean/mockups')

print("""
╔════════════════════════════════════════════╗
║   🌐 OneMoment Mockups Viewer              ║
╚════════════════════════════════════════════╝

🚀 Сервер запускается на порту {}...
""".format(PORT))

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    url = f"http://localhost:{PORT}/gallery.html"
    print(f"✅ Сервер запущен!")
    print(f"📱 Откройте в браузере: {url}")
    print(f"\n💡 Для остановки нажмите Ctrl+C\n")
    
    # Автоматически открываем браузер
    try:
        webbrowser.open(url)
    except:
        pass
    
    httpd.serve_forever()