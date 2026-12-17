@echo off
cd /d "%~dp0"
if not exist node_modules\ (
  call npm install
  if errorlevel 1 goto error
)
call npm run tauri dev
if errorlevel 1 goto error
exit /b 0
:error
echo Error. Revisa los mensajes anteriores.
pause
exit /b 1
