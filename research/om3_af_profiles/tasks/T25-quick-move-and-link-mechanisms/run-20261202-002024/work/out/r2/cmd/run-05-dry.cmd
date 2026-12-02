@echo off
call node26 work\scripts\t25r2.mjs --dry 05 1>work\out\r2\cmd\05-dry-stdout.txt 2>work\out\r2\cmd\05-dry-stderr.txt
set EC=%ERRORLEVEL%
>work\out\r2\cmd\05-dry-exit.txt echo %EC%
exit /b %EC%
