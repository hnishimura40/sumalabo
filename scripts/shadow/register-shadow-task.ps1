# 並走（shadow）の Windows タスクを登録・解除する。夜間本番のタスクには触れない。
#   powershell -ExecutionPolicy Bypass -File scripts\shadow\register-shadow-task.ps1             # 登録（毎日 9:30）
#   powershell -ExecutionPolicy Bypass -File scripts\shadow\register-shadow-task.ps1 -Unregister # 解除
# 一時的に止めるだけなら config\shadow-templates.json の enabled を false にする（タスクは残してよい）。
param(
  [switch]$Unregister,
  [string]$Time = "09:30",
  [string]$RepoPath = "D:\media-dashboard-runner",
  [string]$OutputRoot = "D:\work\sumalabo-shadow"
)
$ErrorActionPreference = "Stop"
$TaskName = "SumaLabo Shadow Templates"

if ($Unregister) {
  if (Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
    Write-Output "解除しました: $TaskName"
  } else {
    Write-Output "登録されていません: $TaskName"
  }
  exit 0
}

$node = (Get-Command node.exe -ErrorAction Stop).Source
$script = Join-Path $RepoPath "scripts\shadow\shadow-run.mjs"
if (-not (Test-Path -LiteralPath $script)) { throw "見つかりません: $script" }
$logDir = Join-Path $OutputRoot "logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$log = Join-Path $logDir "shadow.log"

$action = New-ScheduledTaskAction -Execute "cmd.exe" -Argument "/c `"`"$node`" `"$script`" >> `"$log`" 2>&1`"" -WorkingDirectory $RepoPath
$trigger = New-ScheduledTaskTrigger -Daily -At $Time
$settings = New-ScheduledTaskSettingsSet -ExecutionTimeLimit (New-TimeSpan -Hours 1) -MultipleInstances IgnoreNew -Priority 7 -DontStopIfGoingOnBatteries -AllowStartIfOnBatteries
$principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Principal $principal `
  -Description "すまラボ: 夜間に公開された記事と同じ題材で新しい型の記事を作り、公開せずに保存する（docs/sumalabo-editorial-identity.md 並走）。" -Force | Out-Null
Write-Output "登録しました: $TaskName（毎日 $Time、ログ $log）"
