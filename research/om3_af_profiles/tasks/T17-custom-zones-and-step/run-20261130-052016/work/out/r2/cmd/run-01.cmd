@echo off
> work\out\r2\cmd\01-command.txt echo node26 work/scripts/r2.mjs stock 01
call node26 work\scripts\r2.mjs stock 01 > work\out\r2\cmd\01-stdout.txt 2> work\out\r2\cmd\01-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\01-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
