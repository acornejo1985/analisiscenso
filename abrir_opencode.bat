@echo off
chcp 65001 >nul
title OpenCode - IAGenerativa
cd /d "%~dp0"
if errorlevel 1 (
    echo No se pudo acceder a la carpeta de este archivo
    pause
    exit /b 1
)
opencode
echo.
echo OpenCode termino con codigo %ERRORLEVEL%.
echo La ventana permanece abierta.
pause
