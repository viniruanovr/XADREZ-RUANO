@echo off
cd /d "%~dp0"
start "" http://localhost:8800
node tools/servir.mjs
pause
