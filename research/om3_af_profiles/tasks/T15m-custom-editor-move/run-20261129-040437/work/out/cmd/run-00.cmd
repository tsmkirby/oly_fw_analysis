@echo off
call node26 work/scripts/trace.mjs --dry 00 > work\out\cmd\00-shell.txt 2>&1
set CODE=%ERRORLEVEL%
echo LASTEXITCODE=%CODE% >> work\out\cmd\00-shell.txt
echo LASTEXITCODE=%CODE%
exit /b %CODE%
