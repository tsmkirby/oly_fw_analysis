@echo off
cd /d "%~dp0..\..\.."
set QM_LINK=
set QM_EDGE=
set QM_SEED=
set QM_QMSAVE=
set QM_LINKOFF=
call node26 work\scripts\t34.mjs cand q06 rest 1>work\out\cmd\07-stdout.txt 2>work\out\cmd\07-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\07-exit.txt echo %EC%
exit /b %EC%
