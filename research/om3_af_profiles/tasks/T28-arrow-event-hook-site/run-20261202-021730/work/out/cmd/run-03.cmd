@echo off
call node26 work\scripts\t28.mjs cand 03 1>work\out\cmd\03-stdout.txt 2>work\out\cmd\03-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\03-exit.txt echo %EC%
exit /b %EC%
