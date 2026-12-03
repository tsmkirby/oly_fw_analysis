@echo off
cd /d "%~dp0..\..\.."
set QM_LINK=
set QM_EDGE=1
set QM_SEED=
set QM_QMSAVE=
set QM_LINKOFF=
call node26 work\scripts\qm_v1.mjs cand q03 1>work\out\cmd\04-stdout.txt 2>work\out\cmd\04-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\04-exit.txt echo %EC%
exit /b %EC%
