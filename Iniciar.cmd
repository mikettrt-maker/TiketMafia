@echo off
title TiketMafia
cd /d "%~dp0"
cls
echo ============================================
echo   TiketMafia - Simulador de Boletos
echo ============================================
echo.
echo Abriendo navegador...
start http://localhost:5173
echo.
echo Espera unos segundos y la pagina cargara sola.
echo.
echo Para DETENER el servidor, cierra esta ventana.
echo ============================================
echo.
cmd /c "npm run dev"
pause