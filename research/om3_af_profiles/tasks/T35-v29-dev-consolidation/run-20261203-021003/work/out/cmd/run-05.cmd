@echo off
cd /d "%~dp0..\..\.."
set QM_LINK=
set QM_EDGE=
set QM_SEED=
set QM_QMSAVE=
set QM_LINKOFF=
call node26 work\scripts\qm_row_v1.mjs r04 1>work\out\cmd\05-stdout.txt 2>work\out\cmd\05-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\05-exit.txt echo %EC%
exit /b %EC%
