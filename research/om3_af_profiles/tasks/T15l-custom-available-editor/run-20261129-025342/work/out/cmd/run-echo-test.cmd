@echo off
call node26 -e "process.exit(0)" > work\out\cmd\echo-test.txt 2>&1
set CODE=%ERRORLEVEL%
echo LASTEXITCODE=%CODE% >> work\out\cmd\echo-test.txt
echo LASTEXITCODE=%CODE%
exit /b %CODE%
