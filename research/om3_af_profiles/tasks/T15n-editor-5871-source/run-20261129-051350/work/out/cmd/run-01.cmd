@echo off
call node26 work/scripts/trace.mjs watch-pbs 01 > work\out\cmd\01-shell.txt 2>&1
set CODE=%ERRORLEVEL%
echo LASTEXITCODE=%CODE% >> work\out\cmd\01-shell.txt
echo LASTEXITCODE=%CODE%
exit /b %CODE%
