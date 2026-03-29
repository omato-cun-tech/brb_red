@echo off
cls
echo ======================================================
echo    BRBR_SHOP - ЗАПУСК ТУННЕЛЯ NGROK
echo ======================================================
echo.
echo 1. Зайдите на https://dashboard.ngrok.com/get-started/your-authtoken
echo 2. Скопируйте ваш Authtoken.
echo.
set /p TOKEN="Вставьте ваш токен здесь (или нажмите Enter, если уже вводили): "

if not "%TOKEN%"=="" (
    echo Настройка токена...
    ngrok config add-authtoken %TOKEN%
)

echo.
echo Запуск туннеля на порту 5173...
echo (Убедитесь, что команда 'npm run dev' запущена в другом окне!)
echo.
ngrok http 5173
pause
