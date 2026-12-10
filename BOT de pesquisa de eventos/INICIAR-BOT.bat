@echo off
chcp 65001 >nul
title BOT de Pesquisa de Eventos - Hoje Eu Vou
cd /d "%~dp0"

echo ========================================================================
echo   Iniciando BOT de Pesquisa de Eventos (Santa Cruz do Sul e Regiao)
echo   Painel local: http://localhost:3333
echo ========================================================================
echo.

start "" http://localhost:3333
node server.cjs

pause
