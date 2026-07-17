@echo off
setlocal

title Ejecucion rapida - NutriTips

cd /d "%~dp0client"
if errorlevel 1 (
  echo No se pudo acceder a la carpeta client.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Instalando dependencias del frontend...
  call npm install
  if errorlevel 1 (
    echo Error al instalar dependencias.
    pause
    exit /b 1
  )
)

echo Iniciando la pagina...
call npm run dev

if errorlevel 1 (
  echo Ocurrio un error al iniciar la pagina.
  pause
  exit /b 1
)
