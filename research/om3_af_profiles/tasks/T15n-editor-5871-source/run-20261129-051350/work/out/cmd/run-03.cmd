@echo off
call node26 work/scripts/trace.mjs trial-g 03 > work\out\cmd\03-shell.txt 2>&1
set CODE=%ERRORLEVEL%
echo LASTEXITCODE=%CODE% >> work\out\cmd\03-shell.txt
echo LASTEXITCODE=%CODE%
exit /b %CODE%
