@echo off
set QM_EDGE=1
call node26 work\scripts\qm_v1.mjs cand q04 1>work\out\cmd\04-stdout.txt 2>work\out\cmd\04-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\04-exit.txt echo %EC%
exit /b %EC%
