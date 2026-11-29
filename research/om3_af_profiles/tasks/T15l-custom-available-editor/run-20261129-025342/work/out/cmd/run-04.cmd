@echo off
node26 work/scripts/trace.mjs --dry 04 > work\out\cmd\04-shell.txt 2>&1
set CODE=%ERRORLEVEL%
echo LASTEXITCODE=%CODE%>> work\out\cmd\04-shell.txt
echo LASTEXITCODE=%CODE%
exit /b %CODE%
