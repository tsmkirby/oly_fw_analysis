@echo off
> work\out\r2\cmd\03-command.txt echo node26 work/scripts/r2.mjs size 03
call node26 work\scripts\r2.mjs size 03 > work\out\r2\cmd\03-stdout.txt 2> work\out\r2\cmd\03-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\03-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
