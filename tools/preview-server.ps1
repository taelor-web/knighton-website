param([string]$Root = (Split-Path $PSScriptRoot -Parent), [int]$Port = 8000)
# Local preview server for the Knighton website (no Python needed). Run from anywhere:
#   powershell -ExecutionPolicy Bypass -File tools/preview-server.ps1
# then open http://localhost:8000/
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css'; '.js'='application/javascript'; '.json'='application/json';
  '.svg'='image/svg+xml'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.webp'='image/webp'; '.gif'='image/gif';
  '.ico'='image/x-icon'; '.mp4'='video/mp4'; '.webm'='video/webm'; '.woff2'='font/woff2'; '.woff'='font/woff'; '.txt'='text/plain' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $Root at http://localhost:$Port/  (Ctrl-C to stop)"
$rootFull = [IO.Path]::GetFullPath($Root)
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    $path = [IO.Path]::GetFullPath((Join-Path $rootFull $rel))
    if (-not $path.StartsWith($rootFull)) { $res.StatusCode = 403; $res.Close(); continue }
    if (Test-Path $path -PathType Container) { $path = Join-Path $path 'index.html' }
    elseif (-not (Test-Path $path) -and (Test-Path "$path.html")) { $path = "$path.html" }
    if (Test-Path $path -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($path).ToLower()
      $res.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
      $res.Headers.Add('Cache-Control', 'no-store')
      $fs = [IO.File]::OpenRead($path)
      $res.Headers.Add('Accept-Ranges', 'bytes')
      $range = $ctx.Request.Headers['Range']
      if ($ext -in '.mp4', '.webm' -and -not $range) { $range = 'bytes=0-' }
      if ($range -match '^bytes=(\d+)-(\d*)$') {
        # Serve big media in 1 MB pieces so one slow video reader can't block the (single-threaded) server
        $start = [int64]$matches[1]; $end = if ($matches[2]) { [int64]$matches[2] } else { $fs.Length - 1 }
        $end = [Math]::Min($end, [Math]::Min($start + 1MB - 1, $fs.Length - 1))
        $res.StatusCode = 206
        $res.Headers.Add('Content-Range', "bytes $start-$end/$($fs.Length)")
        $len = $end - $start + 1; $res.ContentLength64 = $len
        $buf = New-Object byte[] $len; $fs.Position = $start; [void]$fs.Read($buf, 0, $len)
        try { $res.OutputStream.Write($buf, 0, $len) } catch {} finally { $fs.Close() }
      } else {
        $res.ContentLength64 = $fs.Length
        try { $fs.CopyTo($res.OutputStream) } catch {} finally { $fs.Close() }
      }
      Write-Host "200 /$rel"
    } else {
      $res.StatusCode = 404
      $b = [Text.Encoding]::UTF8.GetBytes('404 Not Found')
      $res.OutputStream.Write($b, 0, $b.Length)
      Write-Host "404 /$rel"
    }
  } catch { Write-Host "ERR $($_.Exception.Message)" } finally { try { $res.Close() } catch {} }
}
