@echo off
> work\out\cmd\02-command.txt echo node26 work/scripts/t18.mjs trial 02
call node26 work/scripts/t18.mjs trial 02 > work\out\cmd\02-stdout.txt 2> work\out\cmd\02-stderr.txt
set RC=%ERRORLEVEL%
> work\out\cmd\02-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
