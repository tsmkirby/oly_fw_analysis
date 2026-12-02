@echo off
call node26 work\scripts\t28-r2.mjs cand 05 1>work\out\r2\cmd\05-stdout.txt 2>work\out\r2\cmd\05-stderr.txt
set EC=%ERRORLEVEL%
>work\out\r2\cmd\05-exit.txt echo %EC%
exit /b %EC%
