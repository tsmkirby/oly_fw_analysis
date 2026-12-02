@echo off
set QM_LINK=1
call node26 work\scripts\qm_v1.mjs cand q12 1>work\out\cmd\q12-stdout.txt 2>work\out\cmd\q12-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\q12-exit.txt echo %EC%
exit /b %EC%
