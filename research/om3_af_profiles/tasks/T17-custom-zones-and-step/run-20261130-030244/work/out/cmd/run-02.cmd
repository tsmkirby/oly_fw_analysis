@echo off
call node26 work\scripts\zones.mjs stock 02 > work\out\cmd\02-shell.txt 2>&1
set RC=%ERRORLEVEL%
(echo LASTEXITCODE=%RC%)>> work\out\cmd\02-shell.txt
