# Screenshots of local preview pages with headless Chrome (Windows). Example:
#   powershell -ExecutionPolicy Bypass -File tools/screenshot.ps1 -Urls http://localhost:8000/our-approach.html -OutDir $env:TEMP\ka-shots -Width 390 -Height 844 -Sel ".intro"
# Writes <Prefix>01.jpg, 02.jpg... into OutDir. -Sel crops to the elements matching that CSS selector.
param([string[]]$Urls, [string]$OutDir, [int]$Width = 1440, [int]$Height = 900, [string]$Sel = "", [string]$Prefix = "shot")
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $OutDir | Out-Null
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'Google Chrome not found' }
$prof = Join-Path $env:TEMP 'ka-shots-profile'
$port = 9334
$proc = Start-Process $chrome -ArgumentList "--headless=new","--remote-debugging-port=$port","--user-data-dir=$prof","--hide-scrollbars","--mute-audio","--no-first-run","about:blank" -PassThru
Start-Sleep 3
$targets = Invoke-RestMethod "http://127.0.0.1:$port/json/list"
$wsUrl = ($targets | Where-Object type -eq 'page' | Select-Object -First 1).webSocketDebuggerUrl
$ws = New-Object System.Net.WebSockets.ClientWebSocket
$ws.Options.KeepAliveInterval = [TimeSpan]::FromSeconds(20)
$ws.ConnectAsync([Uri]$wsUrl, [Threading.CancellationToken]::None).Wait()
$script:id = 0
function Send-Cdp($method, $params = @{}) {
  $script:id++
  $myId = $script:id
  $json = @{ id = $myId; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  $ws.SendAsync([ArraySegment[byte]]$bytes, 'Text', $true, [Threading.CancellationToken]::None).Wait()
  $buf = New-Object byte[] 1048576
  while ($true) {
    $ms = New-Object IO.MemoryStream
    do {
      $r = $ws.ReceiveAsync([ArraySegment[byte]]$buf, [Threading.CancellationToken]::None).Result
      $ms.Write($buf, 0, $r.Count)
    } while (-not $r.EndOfMessage)
    $txt = [Text.Encoding]::UTF8.GetString($ms.ToArray())
    if ($txt -match ('^\{"id":' + $myId + ',')) { return ($txt | ConvertFrom-Json) }
  }
}
Send-Cdp 'Page.enable' | Out-Null
Send-Cdp 'Emulation.setDeviceMetricsOverride' @{ width = $Width; height = $Height; deviceScaleFactor = 1; mobile = ($Width -lt 768) } | Out-Null
Send-Cdp 'Emulation.setEmulatedMedia' @{ features = @(@{ name = 'prefers-reduced-motion'; value = 'reduce' }) } | Out-Null
$prep = @'
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  document.querySelectorAll('img[loading="lazy"]').forEach(i => i.loading = 'eager');
  for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await wait(120); }
  document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-visible'));
  document.querySelectorAll('.pre').forEach(e => { e.classList.remove('pre'); e.classList.add('in'); });
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
  window.scrollTo(0, 0); await wait(1500);
  const SEL = "__SEL__"; if (SEL) { const els = [...document.querySelectorAll(SEL)]; const r0 = els[0].getBoundingClientRect(), r1 = els[els.length-1].getBoundingClientRect(); return [Math.max(0, Math.floor(r0.top + scrollY - 30)), Math.ceil(r1.bottom - r0.top + 60)]; }
  return [0, Math.ceil(document.documentElement.scrollHeight)];
})()
'@
$prep = $prep.Replace('__SEL__', $Sel)
$i = 0
foreach ($u in $Urls) {
  $i++
  Send-Cdp 'Page.navigate' @{ url = $u } | Out-Null
  for ($t = 0; $t -lt 60; $t++) { Start-Sleep -Milliseconds 500; $rs = Send-Cdp 'Runtime.evaluate' @{ expression = 'document.readyState'; returnByValue = $true }; if ($rs.result.result.value -eq 'complete') { break } }
  $yh = (Send-Cdp "Runtime.evaluate" @{ expression = $prep; awaitPromise = $true; returnByValue = $true }).result.result.value; $y0 = $yh[0]; $h = $yh[1]
  $shot = Send-Cdp 'Page.captureScreenshot' @{ format = 'jpeg'; quality = 82; captureBeyondViewport = $true; clip = @{ x = 0; y = $y0; width = $Width; height = $h; scale = 1 } }
  $name = $Prefix + ('{0:D2}' -f $i)
  [IO.File]::WriteAllBytes((Join-Path $OutDir "$name.jpg"), [Convert]::FromBase64String($shot.result.data))
  "$name $h $u"
}
$ws.Dispose()
Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
Get-Process chrome -ErrorAction SilentlyContinue | Where-Object { $_.Path -and (Get-CimInstance Win32_Process -Filter "ProcessId=$($_.Id)").CommandLine -like '*ka-shots-profile*' } | Stop-Process -Force -ErrorAction SilentlyContinue
