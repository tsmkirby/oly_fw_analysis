@echo off
call node26 work\scripts\zones.mjs stock 01 > work\out\cmd\01-shell.txt 2>&1
echo LASTEXITCODE=%ERRORLEVEL%>> work\out\cmd\01-shell.txt
