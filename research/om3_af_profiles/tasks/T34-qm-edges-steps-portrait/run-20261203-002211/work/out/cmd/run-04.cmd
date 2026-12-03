@echo off
call node26 work\scripts\t34.mjs cand q04 rest 1>work\out\cmd\04-stdout.txt 2>work\out\cmd\04-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\04-exit.txt echo %EC%
exit /b %EC%
