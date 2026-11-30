@echo off
setlocal
cd /d C:\Dev\OM3-tasks\T18-afon-outside-window-reads\ws
> work\out\cmd\00-command.txt echo node26 work/scripts/t18.mjs --dry 00
node26 work/scripts/t18.mjs --dry 00 1>work\out\cmd\00-stdout.txt 2>work\out\cmd\00-stderr.txt
> work\out\cmd\00-exit.txt echo EXIT=%ERRORLEVEL%
exit /b %ERRORLEVEL%
