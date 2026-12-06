@echo off
start "" /min powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "Set-Location '%~dp0ai-exam-prep'; Start-Process 'node.exe' -ArgumentList '.\node_modules\vite\bin\vite.js --port 5173' -WindowStyle Hidden; Start-Sleep -Seconds 2; Start-Process 'http://localhost:5173'"
