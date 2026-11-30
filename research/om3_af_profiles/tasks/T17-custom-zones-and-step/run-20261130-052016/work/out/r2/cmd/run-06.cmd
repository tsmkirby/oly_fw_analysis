@echo off
> work\out\r2\cmd\06-command.txt echo node26 work/scripts/r2.mjs tail 06
call node26 work\scripts\r2.mjs tail 06 > work\out\r2\cmd\06-stdout.txt 2> work\out\r2\cmd\06-stderr.txt
set RC=%ERRORLEVEL%
> work\out\r2\cmd\06-exit.txt echo LASTEXITCODE=%RC%
exit /b %RC%
