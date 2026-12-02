@echo off
call node26 work\scripts\t25r2.mjs cand 06 1>work\out\r2\cmd\06-stdout.txt 2>work\out\r2\cmd\06-stderr.txt
set EC=%ERRORLEVEL%
>work\out\r2\cmd\06-exit.txt echo %EC%
exit /b %EC%
