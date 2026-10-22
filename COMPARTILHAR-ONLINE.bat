@echo off
chcp 65001 >nul
title Compartilhar Portal Hoje Eu Vou Online (Aprovação)
cd /d "D:\Portal de Eventos Santa Cruz"

echo ========================================================================
echo   Iniciando Compartilhamento Momentâneo do Portal Hoje Eu Vou...
echo ========================================================================
echo.

node compartilhar.cjs

echo.
echo Compartilhamento finalizado. Pressione qualquer tecla para fechar esta janela.
pause >nul
