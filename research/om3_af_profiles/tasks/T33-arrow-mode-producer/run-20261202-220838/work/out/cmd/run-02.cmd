@echo off
set QM_EDGE=1
call node26 work\scripts\qm_v1.mjs cand q02 1>work\out\cmd\02-stdout.txt 2>work\out\cmd\02-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\02-exit.txt echo %EC%
exit /b %EC%
