@echo off
call node26 work\scripts\t25.mjs stock 02 1>work\out\cmd\02-stdout.txt 2>work\out\cmd\02-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\02-exit.txt echo %EC%
exit /b %EC%
