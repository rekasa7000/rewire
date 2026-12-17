<#
.SYNOPSIS
  Downloads the msedgedriver that matches the installed WebView2 runtime, for the e2e tests.

.DESCRIPTION
  tauri-driver drives the app through msedgedriver, and the driver's version must match WebView2 exactly.
  Used by e2e.yml and for local runs (docs/CI-CD.md#22-e2eyml). Prints the full path to msedgedriver.exe.

.PARAMETER Destination
  Folder to put msedgedriver.exe in. Default: target/e2e under the repo root (ignored by git).
#>
param(
  [string]$Destination = (Join-Path $PSScriptRoot '..\..\target\e2e')
)

$ErrorActionPreference = 'Stop'

$runtimeKey = '{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}'
$version = $null
foreach ($root in @(
    "HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\$runtimeKey",
    "HKLM:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$runtimeKey",
    "HKCU:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$runtimeKey"
  )) {
  $item = Get-ItemProperty -Path $root -Name pv -ErrorAction SilentlyContinue
  if ($item -and $item.pv -and $item.pv -ne '0.0.0.0') { $version = $item.pv; break }
}
if (-not $version) {
  # Some images register only Edge. The Evergreen WebView2 runtime tracks the Edge stable version.
  $edgeKey = '{56EB18F8-B008-4CBD-B6D2-8C97FE7E9062}'
  foreach ($root in @(
      "HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\$edgeKey",
      "HKLM:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$edgeKey"
    )) {
    $item = Get-ItemProperty -Path $root -Name pv -ErrorAction SilentlyContinue
    if ($item -and $item.pv) { $version = $item.pv; Write-Warning "WebView2 key not found; using the Edge version $version"; break }
  }
}
if (-not $version) { throw 'WebView2 runtime not found. Install it from https://developer.microsoft.com/microsoft-edge/webview2/' }

New-Item -ItemType Directory -Force -Path $Destination | Out-Null
$Destination = (Resolve-Path $Destination).Path
$driver = Join-Path $Destination 'msedgedriver.exe'
$stamp = Join-Path $Destination 'msedgedriver.version'

if ((Test-Path $driver) -and (Test-Path $stamp) -and ((Get-Content $stamp -Raw).Trim() -eq $version)) {
  Write-Host "msedgedriver $version already installed"
  Write-Output $driver
  exit 0
}

$zip = Join-Path $Destination 'edgedriver_win64.zip'
$url = "https://msedgedriver.microsoft.com/$version/edgedriver_win64.zip"
Write-Host "Downloading msedgedriver $version"
Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing
Expand-Archive -Path $zip -DestinationPath $Destination -Force
Remove-Item $zip
Set-Content -Path $stamp -Value $version -NoNewline

Write-Output $driver
