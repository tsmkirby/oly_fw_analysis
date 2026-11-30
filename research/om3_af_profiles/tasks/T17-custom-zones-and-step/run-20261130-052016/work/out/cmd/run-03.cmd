@echo off
call node26 work\scripts\zones.mjs cand 03 > work\out\cmd\03-shell.txt 2>&1
set RC=%ERRORLEVEL%
(echo LASTEXITCODE=%RC%)>> work\out\cmd\03-shell.txt
