#!/usr/bin/env python3
"""HTTP 服务器 — 禁用缓存，解决 Chrome 缓存问题"""
import http.server
import os

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, format, *args):
        # 只显示重要日志
        pass

if __name__ == "__main__":
    os.chdir(os.path.join(os.path.dirname(__file__), "src"))
    server = http.server.HTTPServer(("localhost", 3000), NoCacheHandler)
    print("服务器启动在 http://localhost:3000")
    print("按 Ctrl+C 停止")
    server.serve_forever()
