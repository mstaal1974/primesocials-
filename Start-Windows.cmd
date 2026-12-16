@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 24 from https://nodejs.org/ first. & pause & exit /b 1)
if not exist node_modules\@modelcontextprotocol\sdk\package.json (
 call npm ci --no-audit --no-fund
 if errorlevel 1 (pause & exit /b 1)
)
if not exist .env.local (
 node setup.js
 if errorlevel 1 (pause & exit /b 1)
 echo Keep your password handy. Add the OpenAI key in Notepad, save and close it.
 start /wait notepad.exe .env.local
)
start "" /b cmd /c "timeout /t 3 >nul & start http://127.0.0.1:3030/"
node local.js
pause
