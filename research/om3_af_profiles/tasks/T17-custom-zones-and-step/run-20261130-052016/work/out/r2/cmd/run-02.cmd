@echo off
> work\out\r2\cmd\02-command.txt echo node26 work/scripts/r2.mjs save 02
call node26 work\scripts\r2.mjs save 02 > work\out\r2\cmd\02-stdout.txt 2> work\out\r2\cmd\02-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\02-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
