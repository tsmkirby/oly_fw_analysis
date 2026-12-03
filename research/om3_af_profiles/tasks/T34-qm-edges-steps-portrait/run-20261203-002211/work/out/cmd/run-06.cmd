@echo off
call node26 work\scripts\t34.mjs stock q06 more 1>work\out\cmd\06-stdout.txt 2>work\out\cmd\06-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\06-exit.txt echo %EC%
exit /b %EC%
