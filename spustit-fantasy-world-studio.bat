@echo off
setlocal

cd /d "%~dp0"

if not exist "node_modules" (
  echo Instalujem zavislosti...
  call npm install
  if errorlevel 1 (
    echo.
    echo Instalace zavislosti selhala.
    pause
    exit /b 1
  )
)

echo Spoustim Fantasy World Studio...
echo Pro ukonceni zavrete toto okno.
echo.

call npm run dev -- --host 127.0.0.1 --open

endlocal
