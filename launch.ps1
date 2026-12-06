param([string]$RootDir)
$AppDir = Join-Path $RootDir "ai-exam-prep"
Set-Location $AppDir

if (-not (Test-Path "node_modules")) {
    Start-Process "cmd.exe" -ArgumentList "/c npm install" -Wait -WindowStyle Hidden
}

$vite = Start-Process "node.exe" -ArgumentList ".\node_modules\vite\bin\vite.js --port 5173" -PassThru -WindowStyle Hidden

for ($i = 0; $i -lt 40; $i++) {
    try {
        $tcp = New-Object System.Net.Sockets.TcpClient("127.0.0.1", 5173)
        $tcp.Close()
        break
    } catch {
        Start-Sleep -Milliseconds 300
    }
}

$profileDir = Join-Path $env:TEMP "ai-exam-prep-app"
$edgePaths = @(
    "$env:ProgramFiles(x86)\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
)
$chromePaths = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "$env:ProgramFiles(x86)\Google\Chrome\Application\chrome.exe",
    "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
)

$browserExe = ($chromePaths + $edgePaths) | Where-Object { Test-Path $_ } | Select-Object -First 1

if ($browserExe) {
    $browser = Start-Process $browserExe -ArgumentList "--app=http://localhost:5173", "--user-data-dir=`"$profileDir`"" -PassThru
    $browser.WaitForExit()
} else {
    Start-Process "http://localhost:5173"
    exit 0
}

Get-CimInstance Win32_Process | Where-Object { $_.ParentProcessId -eq $vite.Id -or $_.ProcessId -eq $vite.Id } | ForEach-Object {
    Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
}
