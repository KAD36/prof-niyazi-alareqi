$Root = 'D:\Prof-Chemistry-Portfolio'
Write-Output '=== D:\Prof-Chemistry-Portfolio Disk Usage Breakdown ==='
$Drive = Get-PSDrive -Name D
Write-Output ("D: Free = {0:N2} GB ({1} bytes)" -f ($Drive.Free / 1GB), $Drive.Free)

foreach ($sub in @('source', 'docs', 'site', '.cache', '.tools', '.agents')) {
  $p = Join-Path $Root $sub
  if (Test-Path $p) {
    $bytes = (Get-ChildItem -Path $p -Force -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum
    if (-not $bytes) { $bytes = 0 }
    Write-Output ("{0,-12}: {1,8:N2} MB" -f $sub, ($bytes / 1MB))
  }
}

if (Test-Path "$Root\site\.npmrc") {
  Write-Output '=== site\.npmrc ==='
  Get-Content "$Root\site\.npmrc"
}

Write-Output '=== Cache dirs populated on D: ==='
Get-ChildItem "$Root\.cache" -Force | ForEach-Object {
  $b = (Get-ChildItem $_.FullName -Force -Recurse -File -ErrorAction SilentlyContinue | Measure-Object -Property Length -Sum).Sum
  if (-not $b) { $b = 0 }
  Write-Output ("{0,-15}: {1,8:N2} MB" -f $_.Name, ($b / 1MB))
}
