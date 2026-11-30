@echo off
> work\out\r2\cmd\04-command.txt echo node26 work/scripts/r2-04.mjs all 04
call node26 work/scripts/r2-04.mjs all 04 > work\out\r2\cmd\04-stdout.txt 2> work\out\r2\cmd\04-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\04-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
