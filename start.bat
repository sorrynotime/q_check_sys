@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  q_check_sys - 统一检索系统
echo  正在启动本地服务，浏览器将自动打开首页...
echo  数据源: data/*.json
echo.
start "" "http://127.0.0.1:8899/index.html"
python -m http.server 8899 --bind 127.0.0.1
