@echo off
chcp 65001 >nul
cd /d "%~dp0"
title q_check_sys
echo.
echo  q_check_sys - local search site
echo.
where python >nul 2>nul
if errorlevel 1 goto nopython
python "%~dp0_tools\serve.py"
if errorlevel 1 pause
exit /b 0

:nopython
echo  [ERROR] Python not found in PATH. Install Python or add it to PATH.
echo.
pause
exit /b 1
