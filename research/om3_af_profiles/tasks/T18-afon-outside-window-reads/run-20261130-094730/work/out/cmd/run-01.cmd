@echo off
> work\out\cmd\01-command.txt echo node26 work/scripts/t18.mjs disp 01
call node26 work/scripts/t18.mjs disp 01 > work\out\cmd\01-stdout.txt 2> work\out\cmd\01-stderr.txt
set RC=%ERRORLEVEL%
> work\out\cmd\01-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
