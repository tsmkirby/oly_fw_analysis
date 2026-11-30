@echo off
> work\out\r2\cmd\00-command.txt echo node26 work/scripts/r2.mjs --dry 00
call node26 work\scripts\r2.mjs --dry 00 > work\out\r2\cmd\00-stdout.txt 2> work\out\r2\cmd\00-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\00-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
