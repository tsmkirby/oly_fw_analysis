@echo off
call node26 work\scripts\t28-r2.mjs stock 04 1>work\out\r2\cmd\04-stdout.txt 2>work\out\r2\cmd\04-stderr.txt
set EC=%ERRORLEVEL%
>work\out\r2\cmd\04-exit.txt echo %EC%
exit /b %EC%
