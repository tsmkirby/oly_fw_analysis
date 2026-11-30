@echo off
> work\out\r2\cmd\05-command.txt echo node26 work/scripts/r2.mjs stock 05
call node26 work\scripts\r2.mjs stock 05 > work\out\r2\cmd\05-stdout.txt 2> work\out\r2\cmd\05-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\05-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
