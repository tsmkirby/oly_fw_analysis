@echo off
> work\out\cmd\03-command.txt echo node26 work/scripts/t18.mjs trial 03 resume
call node26 work/scripts/t18.mjs trial 03 resume > work\out\cmd\03-stdout.txt 2> work\out\cmd\03-stderr.txt
set RC=%ERRORLEVEL%
> work\out\cmd\03-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
