@echo off
call node26 work\scripts\zones.mjs --dry 00 > work\out\cmd\00-shell.txt 2>&1
echo LASTEXITCODE=%ERRORLEVEL%>> work\out\cmd\00-shell.txt
