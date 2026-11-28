#!/usr/bin/env python3
"""
Zero-dependency Python HTTP Server for MD Rasel Hossen Portfolio
Run with: python3 server.py OR npm run serve
"""

import sys
import os
import socket
from http.server import HTTPServer, SimpleHTTPRequestHandler

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
CANDIDATE_PORTS = [8080, 3000, 5000, 8081, 8888, 8008]

class PortfolioHTTPRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        # Disable caching for seamless local development
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, format, *args):
        # Clean terminal output
        sys.stderr.write(f"\x1b[90m[{self.log_date_time_string()}] {args[0]} - {args[1]}\x1b[0m\n")

def is_port_free(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        try:
            s.bind(('0.0.0.0', port))
            return True
        except OSError:
            return False

def find_available_port():
    if "PORT" in os.environ:
        try:
            p = int(os.environ["PORT"])
            if is_port_free(p):
                return p
        except ValueError:
            pass

    for p in CANDIDATE_PORTS:
        if is_port_free(p):
            return p

    # Fallback search
    for p in range(8080, 8200):
        if is_port_free(p):
            return p
    return 8080

def run():
    os.chdir(ROOT_DIR)
    port = find_available_port()

    HTTPServer.allow_reuse_address = True
    httpd = HTTPServer(('0.0.0.0', port), PortfolioHTTPRequestHandler)

    url = f"http://localhost:{port}"
    print("\n\x1b[32m===============================================================\x1b[0m", flush=True)
    print("\x1b[1m\x1b[32m  🚀 MD RASEL HOSSEN - PORTFOLIO LOCALHOST SERVER READY\x1b[0m", flush=True)
    print("\x1b[32m===============================================================\x1b[0m", flush=True)
    print(f"\n  \x1b[1m\x1b[36m👉 Local URL:\x1b[0m   \x1b[4m\x1b[36m{url}\x1b[0m", flush=True)
    print(f"  \x1b[90m📁 Serving:\x1b[0m     {ROOT_DIR}", flush=True)
    print(f"  \x1b[90m🐍 Engine:\x1b[0m      Python {sys.version.split()[0]} HTTP Server", flush=True)
    print("\n  \x1b[33mPress Ctrl+C to terminate the server.\x1b[0m\n", flush=True)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\x1b[33mShutting down Python localhost server...\x1b[0m")
        httpd.server_close()
        print("\x1b[32mServer stopped successfully.\x1b[0m\n")
        sys.exit(0)

if __name__ == '__main__':
    run()
