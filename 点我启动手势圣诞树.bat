@echo off
chcp 65001 >nul
title 手势3D照片圣诞树
cd /d "%~dp0"

rem 依次尝试 Python / Node / PowerShell 启动本地服务器，谁有用谁
where python >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:8848/index.html"
  python -m http.server 8848
  goto :end
)
where py >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:8848/index.html"
  py -m http.server 8848
  goto :end
)
where node >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:8848/index.html"
  node server.js 8848
  goto :end
)

echo 没找到 Python / Node，改用系统自带的 PowerShell 启动...
start "" "http://localhost:8848/index.html"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"

:end
pause
