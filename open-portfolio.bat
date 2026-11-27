@echo off
setlocal

set "PHP_EXE=C:\xampp\php\php.exe"
set "PORT=8000"
set "PORTFOLIO_URL=http://127.0.0.1:%PORT%/index.html"

if not exist "%PHP_EXE%" (
    echo PHP was not found at "%PHP_EXE%".
    echo Please install XAMPP or update PHP_EXE in this file.
    pause
    exit /b 1
)

curl.exe --silent --fail "%PORTFOLIO_URL%" >nul 2>nul
if errorlevel 1 (
    start "Portfolio PHP server" /D "%~dp0" "%PHP_EXE%" -S 127.0.0.1:%PORT% -t "%~dp0"
    timeout /t 2 /nobreak >nul
)

curl.exe --silent --fail "%PORTFOLIO_URL%" >nul 2>nul
if errorlevel 1 (
    echo Could not start the portfolio server on port %PORT%.
    echo Check whether another application is already using this port.
    pause
    exit /b 1
)

start "" "%PORTFOLIO_URL%"
endlocal
