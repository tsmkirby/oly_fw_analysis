@echo off
cd /d "%~dp0..\..\.."
set QM_LINK=
set QM_EDGE=
set QM_SEED=
set QM_QMSAVE=
set QM_LINKOFF=
call node26 work\scripts\codec_v4.test.mjs 1>work\out\cmd\01-stdout.txt 2>work\out\cmd\01-stderr.txt
set EC=%ERRORLEVEL%
>work\out\cmd\01-exit.txt echo %EC%
exit /b %EC%
