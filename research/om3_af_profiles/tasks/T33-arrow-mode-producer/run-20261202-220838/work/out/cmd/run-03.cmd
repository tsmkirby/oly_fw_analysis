@echo off
set QM_INEDIT=1
call node26 work\scripts\qm_v1.mjs stock q03 1>work\out\cmd\03-stdout.txt 2>work\out\cmd\03-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\03-exit.txt echo %EC%
exit /b %EC%
