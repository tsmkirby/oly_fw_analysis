@echo off
call node26 work/scripts/trace.mjs watch-cand 02 > work\out\cmd\02-shell.txt 2>&1
set CODE=%ERRORLEVEL%
echo LASTEXITCODE=%CODE% >> work\out\cmd\02-shell.txt
echo LASTEXITCODE=%CODE%
exit /b %CODE%
