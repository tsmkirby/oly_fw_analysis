param(
  [Parameter(Mandatory = $true)][string]$Id,
  [Parameter(Mandatory = $true)][string]$ArgsLine,
  [Parameter(Mandatory = $true)][string]$ExpectCount,
  [Parameter(Mandatory = $true)][string]$Note
)
$ErrorActionPreference = 'Continue'
$root = (Get-Location).Path
$cmdDir = Join-Path $root 'work\out\cmd'
New-Item -ItemType Directory -Force -Path $cmdDir | Out-Null
$command = "node26 work/scripts/effect.mjs $ArgsLine"
$stdoutPath = Join-Path $cmdDir "$Id-stdout.txt"
$stderrPath = Join-Path $cmdDir "$Id-stderr.txt"
$shellPath = Join-Path $cmdDir "$Id-shell.txt"
$commandPath = Join-Path $cmdDir "$Id-command.txt"
$startedPath = Join-Path $cmdDir "$Id-started.txt"
Set-Content -Path $commandPath -Value $command -Encoding utf8
if (Test-Path $startedPath) { Remove-Item $startedPath }
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = 'cmd.exe'
$psi.Arguments = '/c ' + $command
$psi.WorkingDirectory = $root
$psi.UseShellExecute = $false
$psi.RedirectStandardOutput = $true
$psi.RedirectStandardError = $true
$psi.CreateNoWindow = $true
$p = New-Object System.Diagnostics.Process
$p.StartInfo = $psi
$startedOk = $false
$exitCode = 1
$outText = ''
$errText = ''
$launchError = ''
try {
  [void]$p.Start()
  $outTask = $p.StandardOutput.ReadToEndAsync()
  $errTask = $p.StandardError.ReadToEndAsync()
  $p.WaitForExit()
  $outText = $outTask.Result
  $errText = $errTask.Result
  $exitCode = $p.ExitCode
  $startedOk = $true
} catch {
  $launchError = $_.Exception.Message
  $exitCode = 1
}
Set-Content -Path $stdoutPath -Value $outText -Encoding utf8
Set-Content -Path $stderrPath -Value $errText -Encoding utf8
$reached = (Test-Path $startedPath) -and ((Get-Content -Raw $startedPath) -match 'before-runZone')
$counted = ($ExpectCount -eq 'yes' -and $reached)
$countedWord = $(if ($counted) { 'yes' } else { 'no' })
$shell = @(
  "command: $command"
  "working_directory: $root"
  "launcher: cmd.exe /c  (no shell redirection inside the /c string)"
  "LASTEXITCODE: $exitCode"
  "reached_runZone: $reached"
  "counted: $countedWord"
  "note: $Note"
)
if ($launchError) { $shell += "launch_error: $launchError" }
Set-Content -Path $shellPath -Value ($shell -join "`r`n") -Encoding utf8
Add-Content -Path $shellPath -Value "`r`n----- stdout -----`r`n$outText`r`n----- stderr -----`r`n$errText" -Encoding utf8
$ledger = Join-Path $cmdDir 'ledger.md'
if (-not (Test-Path $ledger)) {
  @(
    '# Start ledger'
    ''
    'An emulator process start is counted only when effect.mjs reached runZone (work/out/cmd/<id>-started.txt contains before-runZone). A dry import does not call runZone and is not counted. Ghidra is not an emulator start.'
    ''
    '| id | counted | exit | command | note |'
    '|----|---------|------|---------|------|'
  ) | Set-Content -Path $ledger -Encoding utf8
}
$safeNote = $Note -replace '\|', '/'
Add-Content -Path $ledger -Value "| $Id | $countedWord | $exitCode | ``$command`` | $safeNote |" -Encoding utf8
Write-Output "id=$Id exit=$exitCode counted=$countedWord reached=$reached"
exit $exitCode
