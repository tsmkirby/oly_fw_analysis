@echo off
cd /d "%~dp0..\..\.."
set QM_LINK=1
set QM_EDGE=
set QM_SEED=
set QM_QMSAVE=
set QM_LINKOFF=
call node26 work\scripts\qm_v1.mjs cand q02 1>work\out\cmd\03-stdout.txt 2>work\out\cmd\03-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\03-exit.txt echo %EC%
exit /b %EC%
