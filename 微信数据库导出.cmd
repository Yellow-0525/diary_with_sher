@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "D="
set /p D=输入日期 YYYY-MM-DD（直接回车 = 今天）:
if "%D%"=="" (
  for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set "D=%%i"
)

echo.
echo  日期：%D%
echo.

if not exist "tools\.wx4keys.json" (
  echo  第一次使用：正在从微信内存里取数据库密钥……
  echo  （微信需要保持登录并正在运行）
  python tools\wx4_config.py
  if errorlevel 1 (
    echo.
    echo  取密钥失败。请确认：
    echo    1. 微信已登录且正在运行
    echo    2. 微信版本在 4.0 以上
    echo.
    pause
    exit /b 1
  )
)

python tools\wx4_export.py --date %D% --out "聊天文字.txt"
if errorlevel 1 (
  echo.
  echo  导出失败，请看上面的报错。
  pause
  exit /b 1
)

echo.
echo  已生成 聊天文字.txt，正在打开……
start "" notepad "%CD%\聊天文字.txt"
timeout /t 2 >nul
