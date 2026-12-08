@echo off
chcp 65001 >nul
setlocal
echo ============================================
echo  Doubao scene art - batch driver
echo ============================================
powershell -STA -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\doubao-scene.ps1" %*
echo.
pause
