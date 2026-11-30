param(
  [Parameter(Mandatory = $true)][string]$Nn,
  [Parameter(ValueFromRemainingArguments = $true)][string[]]$Cmd
)
$ErrorActionPreference = 'Continue'
$cmdDir = Join-Path (Get-Location) 'work\out\cmd'
New-Item -ItemType Directory -Force -Path $cmdDir | Out-Null
$line = ($Cmd -join ' ')
[System.IO.File]::WriteAllText((Join-Path $cmdDir "$Nn-cmd.txt"), $line + "`r`n")
$stdoutPath = Join-Path $cmdDir "$Nn-stdout.txt"
$stderrPath = Join-Path $cmdDir "$Nn-stderr.txt"
& $Cmd[0] @($Cmd[1..($Cmd.Length - 1)]) 1> $stdoutPath 2> $stderrPath
$code = $LASTEXITCODE
if ($null -eq $code) { $code = 0 }
$out = ''
$err = ''
if (Test-Path $stdoutPath) { $out = [System.IO.File]::ReadAllText($stdoutPath) }
if (Test-Path $stderrPath) { $err = [System.IO.File]::ReadAllText($stderrPath) }
$shell = @"
capture: work/scripts/capture.ps1 launched the command below in this same PowerShell process, redirected stdout and stderr to separate files, then appended LASTEXITCODE from `$LASTEXITCODE.
command: $line
LASTEXITCODE=$code
----- stdout -----
$out
----- stderr -----
$err
"@
[System.IO.File]::WriteAllText((Join-Path $cmdDir "$Nn-shell.txt"), $shell)
Write-Output "LASTEXITCODE=$code"
exit $code
