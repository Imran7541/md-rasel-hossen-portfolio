#!/usr/bin/env bash
# ==============================================================================
# Localhost Server Launcher for MD Rasel Hossen Portfolio
# Automatically selects Python 3 or Node.js to serve the website on port 8080.
# ==============================================================================

set -e

PORT="${PORT:-8080}"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" >/dev/null 2>&1 && pwd)"
cd "$DIR"

echo -e "\033[1;32m===============================================================\033[0m"
echo -e "\033[1;32m  🚀 Launching MD Rasel Hossen Portfolio on Localhost\033[0m"
echo -e "\033[1;32m===============================================================\033[0m"

# Check if Python 3 is available
if command -v python3 >/dev/null 2>&1; then
  echo -e "\033[90m[Detected]\033[0m Python 3 environment found. Starting Python server..."
  exec python3 server.py
# Check if Node.js is available
elif command -v node >/dev/null 2>&1; then
  echo -e "\033[90m[Detected]\033[0m Node.js environment found. Starting Node server..."
  exec node server.js
# Check if npx http-server is available
elif command -v npx >/dev/null 2>&1; then
  echo -e "\033[90m[Detected]\033[0m Running via npx http-server..."
  exec npx --yes http-server -p "$PORT" -c-1
else
  echo -e "\033[31m[Error] Neither Python 3 nor Node.js was found in PATH.\033[0m"
  echo "Please install Python 3 or Node.js to run the local server."
  exit 1
fi
