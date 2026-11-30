@echo off
> work\out\cmd\00b-command.txt echo node26 work/scripts/t18.mjs --dry 00b
call node26 work/scripts/t18.mjs --dry 00b > work\out\cmd\00b-stdout.txt 2> work\out\cmd\00b-stderr.txt
set RC=%ERRORLEVEL%
> work\out\cmd\00b-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
