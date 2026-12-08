@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在安装依赖（第一次需要联网，之后可离线）...
call npm install --no-audit --no-fund
echo 正在打包成单个 HTML...
call npm run build
if errorlevel 1 (
  echo 打包失败，请看上面的报错。
  pause
  exit /b 1
)
copy /y "dist\index.html" "一日一页.html" >nul
echo.
echo 完成：一日一页.html 已更新。双击 打开日记.cmd 即可使用。
pause
