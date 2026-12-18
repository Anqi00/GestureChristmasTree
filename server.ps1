# 备用本地服务器（PowerShell 版，电脑上不用装任何东西）
$port = 8848
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$mime = @{
  ".html" = "text/html; charset=utf-8"; ".js" = "text/javascript; charset=utf-8"
  ".css" = "text/css; charset=utf-8"; ".svg" = "image/svg+xml"
  ".png" = "image/png"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"
  ".gif" = "image/gif"; ".webp" = "image/webp"; ".ico" = "image/x-icon"
  ".txt" = "text/plain; charset=utf-8"; ".md" = "text/plain; charset=utf-8"
}
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try {
  $listener.Start()
} catch {
  Write-Host "无法启动本地服务器（端口 $port 可能被占用），请换一个端口或安装 Python 后重试。"
  Write-Host $_.Exception.Message
  Read-Host "按回车退出"
  exit 1
}
Write-Host ""
Write-Host "  🎄 手势3D照片圣诞树 · 本地服务器已启动"
Write-Host "  👉 浏览器打开: http://localhost:$port"
Write-Host "  ⚠️  这个小黑窗别关，关了就打不开网页了"
Write-Host ""
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $req = $ctx.Request
  $res = $ctx.Response
  try {
    $p = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath)
    if ($p -eq "/") { $p = "/index.html" }
    $file = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $p.TrimStart("/")))
    if ($file.StartsWith($root) -and (Test-Path $file -PathType Leaf)) {
      $ext = [System.IO.Path]::GetExtension($file).ToLower()
      $ct = "application/octet-stream"
      if ($mime.ContainsKey($ext)) { $ct = $mime[$ext] }
      $bytes = [System.IO.File]::ReadAllBytes($file)
      $res.ContentLength = $bytes.Length
      $res.ContentType = $ct
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
      $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $res.ContentLength = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    }
  } catch {
    try { $res.StatusCode = 500 } catch {}
  } finally {
    $res.Close()
  }
}
