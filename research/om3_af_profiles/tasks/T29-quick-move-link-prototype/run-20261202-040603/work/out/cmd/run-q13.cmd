@echo off
set QM_LINK=
call node26 work\scripts\qm_v1.mjs stock q13 1>work\out\cmd\q13-stdout.txt 2>work\out\cmd\q13-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\q13-exit.txt echo %EC%
exit /b %EC%
