@echo off
set QM_LINK=
call node26 work\scripts\qm_v1.mjs cand q11 1>work\out\cmd\q11-stdout.txt 2>work\out\cmd\q11-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\q11-exit.txt echo %EC%
exit /b %EC%
