@echo off
chcp 65001 >nul
cd /d "%~dp0daa-exam-prep"

if not exist "node_modules" (
  echo Dang cai dat thu vien lan dau, vui long cho...
  call npm install
)

start "" /min powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "Set-Location '%~dp0daa-exam-prep'; Start-Process 'node.exe' -ArgumentList '.\node_modules\vite\bin\vite.js --port 5173' -WindowStyle Hidden; Start-Sleep -Seconds 2; Start-Process 'http://localhost:5173'"
