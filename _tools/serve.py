# -*- coding: utf-8 -*-
"""q_check_sys 本地静态服务
- 所有响应加 no-store，避免浏览器缓存旧页面/旧数据
- 绑定成功后再打开浏览器，并带时间戳绕过旧缓存
- 8899 被占用时自动顺延端口
"""
import http.server
import os
import sys
import threading
import time
import webbrowser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = "127.0.0.1"
BASE_PORT = 8899


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


class Server(http.server.ThreadingHTTPServer):
    # Windows 下 allow_reuse_address 会允许重复绑定同一端口，必须关掉才能发现占用
    allow_reuse_address = False
    daemon_threads = True


def main():
    server = None
    port = BASE_PORT
    for candidate in range(BASE_PORT, BASE_PORT + 20):
        try:
            server = Server((HOST, candidate), Handler)
            port = candidate
            break
        except OSError:
            continue
    if server is None:
        print("[错误] 8899-8918 端口全部被占用，无法启动。")
        return 1

    url = f"http://{HOST}:{port}/index.html?t={int(time.time())}"
    print(f"  服务已启动: http://{HOST}:{port}  (PID {os.getpid()})")
    print(f"  根目录: {ROOT}")
    print("  保持本窗口开启即服务运行中，关闭窗口或按 Ctrl+C 结束服务")
    if port != BASE_PORT:
        print(f"  提示: {BASE_PORT} 被占用，已改用 {port}")

    def open_browser():
        time.sleep(0.3)
        webbrowser.open(url)

    threading.Thread(target=open_browser, daemon=True).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  已停止。")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
