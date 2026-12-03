@echo off
set QM_EDGE=1
call node26 work\scripts\qm_v1.mjs stock q01 1>work\out\cmd\01-stdout.txt 2>work\out\cmd\01-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\01-exit.txt echo %EC%
exit /b %EC%
