@echo off
call node26 work\scripts\zones.mjs reopen 04 > work\out\cmd\04-shell.txt 2>&1
set RC=%ERRORLEVEL%
(echo LASTEXITCODE=%RC%)>> work\out\cmd\04-shell.txt
