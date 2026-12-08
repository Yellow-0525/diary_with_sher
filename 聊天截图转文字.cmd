@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "聊天截图" mkdir "聊天截图"

echo.
echo  把微信聊天截图存进「聊天截图」文件夹，然后回车继续。
echo  （按顺序命名最好：01.png 02.png 03.png ...）
echo.
start "" explorer "%CD%\聊天截图"
pause >nul

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "tools\ocr.ps1" -Folder "%CD%\聊天截图" -Out "%CD%\聊天文字.txt"
if errorlevel 1 (
  echo.
  echo  没识别成功。请确认：
  echo    1. 「聊天截图」里有 png / jpg 图片
  echo    2. 系统装了中文 OCR（Windows 设置里加过中文语言包）
  echo.
  pause
  exit /b 1
)

echo.
echo  已生成 聊天文字.txt，正在打开……
start "" notepad "%CD%\聊天文字.txt"
timeout /t 2 >nul
