@echo off
chcp 65001 >nul
title DSH Software Site - Public
setlocal
cd /d "%~dp0"

echo ============================================================
echo  Starting local server on port 8080 ...
echo ============================================================

if not exist "D:\py\python.exe" (
  echo [ERROR] Python not found at D:\py\python.exe
  echo         Edit this script and point it to your python.exe
  pause
  exit /b 1
)

start "site-server" /min "D:\py\python.exe" -m http.server 8080 --bind 0.0.0.0
timeout /t 2 >nul

echo Local:      http://127.0.0.1:8080
echo LAN:        http://192.168.10.102:8080
echo.
echo ============================================================
echo  Creating public tunnel (no account needed) ...
echo  Watch the box below for the https://....trycloudflare.com URL
echo  Keep this window open; closing it kills the public link.
echo ============================================================
echo.

if not exist "tools\cloudflared.exe" (
  echo [ERROR] tools\cloudflared.exe not found
  pause
  exit /b 1
)

tools\cloudflared.exe tunnel --url http://127.0.0.1:8080 --no-autoupdate

echo.
echo Tunnel closed. Press any key to exit.
pause >nul
endlocal
