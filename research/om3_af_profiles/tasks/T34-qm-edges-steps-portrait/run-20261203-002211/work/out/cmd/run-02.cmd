@echo off
call node26 work\scripts\t34.mjs stock q02 rest 1>work\out\cmd\02-stdout.txt 2>work\out\cmd\02-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\02-exit.txt echo %EC%
exit /b %EC%
