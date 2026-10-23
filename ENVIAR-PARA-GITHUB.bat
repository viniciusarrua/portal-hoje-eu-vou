@echo off
chcp 65001 >nul
title Enviando Portal Hoje Eu Vou para o GitHub
cd /d "%~dp0"

echo ========================================================================
echo   Enviando o Portal Hoje Eu Vou para o GitHub...
echo   Repositorio: https://github.com/respiracomunicacao/portal-hoje-eu-vou
echo ========================================================================
echo.
echo Se uma janela de login do GitHub abrir na tela ou no navegador,
echo clique em "Sign in with your browser" para confirmar a autorizacao.
echo.

git push -u origin main

if %ERRORLEVEL% equ 0 (
    echo.
    echo ========================================================================
    echo   [SUCESSO] O projeto foi enviado para o GitHub!
    echo ========================================================================
    echo.
    echo Agora acesse o link abaixo para convidar seu amigo como colaborador:
    echo https://github.com/respiracomunicacao/portal-hoje-eu-vou/settings/access
) else (
    echo.
    echo Houve um problema ou a autenticacao nao foi concluida.
)

echo.
pause
