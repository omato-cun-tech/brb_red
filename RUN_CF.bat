@echo off
cls
echo ======================================================
echo    BRBR_SHOP - ЗАПУСК ТУННЕЛЯ CLOUDFLARE
echo ======================================================
echo.
echo 1. Убедитесь, что 'npm run dev' запущен в другом окне.
echo 2. После запуска найдите строку:
echo    "https://your-unique-name.trycloudflare.com"
echo 3. СКОПИРУЙТЕ ЭТУ ССЫЛКУ И ВСТАВЬТЕ В НАСТРОЙКИ БОТА (BotFather).
echo.
echo ПРИМЕЧАНИЕ: Это самый стабильный способ из бесплатных!
echo.
echo ======================================================
echo.
npx cloudflared tunnel --url http://localhost:5173
pause
