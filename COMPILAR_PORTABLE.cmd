@echo off
cd /d "%~dp0"
if not exist node_modules\ (
  call npm install
  if errorlevel 1 goto error
)
call npm test
if errorlevel 1 goto error
call npm run portable
if errorlevel 1 goto error
echo Ejecutable esperado: src-tauri\target\release\cartilla-cyber.exe
pause
exit /b 0
:error
echo Error. Revisa los mensajes anteriores.
pause
exit /b 1
