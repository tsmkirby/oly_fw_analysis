@echo off
call node26 work\scripts\t34.mjs cand q07 more 1>work\out\cmd\07-stdout.txt 2>work\out\cmd\07-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\07-exit.txt echo %EC%
exit /b %EC%
