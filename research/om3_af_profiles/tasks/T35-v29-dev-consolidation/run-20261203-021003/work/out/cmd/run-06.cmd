@echo off
cd /d "%~dp0..\..\.."
set QM_LINK=
set QM_EDGE=
set QM_SEED=1
set QM_QMSAVE=1
set QM_LINKOFF=1
call node26 work\scripts\qm_row_v1.mjs r05 1>work\out\cmd\06-stdout.txt 2>work\out\cmd\06-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\06-exit.txt echo %EC%
exit /b %EC%
