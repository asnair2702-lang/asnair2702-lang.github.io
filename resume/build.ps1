# Rebuilds public/Abhishek_S_Nair_Resume.pdf from resume/resume.html using Microsoft Edge (headless).
$root = Split-Path -Parent $PSScriptRoot
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }
$src = (Resolve-Path "$root\resume\resume.html").Path
$out = "$root\public\Abhishek_S_Nair_Resume.pdf"
& $edge --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$out" "file:///$($src -replace '\\','/')" | Out-Null
Start-Sleep -Seconds 2
Get-Item $out | Select-Object Name, Length
