@echo off
call node26 work\scripts\t34.mjs stock q05 step 1>work\out\cmd\05-stdout.txt 2>work\out\cmd\05-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\05-exit.txt echo %EC%
exit /b %EC%
