@echo off
REM Schnell Deutsch with the Schreiben examiner feedback, for testing on this computer.
REM Needs GEMINI_API_KEY in .env. Close this window to stop.
cd /d "%~dp0"
set "RUN=node"
where node >nul 2>nul && goto run
set "RUN=%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe"
if not exist "%RUN%" set "RUN=%ProgramFiles%\Microsoft VS Code\Code.exe"
if not exist "%RUN%" goto nonode
set ELECTRON_RUN_AS_NODE=1
:run
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:8787"
"%RUN%" scripts\dev-server.js
goto :eof
:nonode
echo Node.js was not found. Install it from https://nodejs.org and start this file again.
pause
