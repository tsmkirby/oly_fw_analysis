@echo off
call node26 work\scripts\t28.mjs stock 01 1>work\out\cmd\01-stdout.txt 2>work\out\cmd\01-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\01-exit.txt echo %EC%
exit /b %EC%
