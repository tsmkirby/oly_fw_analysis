@echo off
call node26 work\scripts\t25.mjs --dry 00 1>work\out\cmd\00-stdout.txt 2>work\out\cmd\00-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\00-exit.txt echo %EC%
exit /b %EC%
