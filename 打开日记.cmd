@echo off
chcp 65001 >nul
cd /d "%~dp0"
if exist "一日一页.html" (
  start "" "一日一页.html"
) else (
  echo 没找到 一日一页.html。
  echo 请先运行 打包.cmd 生成它。
  pause
)
