param([Parameter(Mandatory=$true)][string]$Output,[string]$SdkArchive)
$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$abs = [IO.Path]::GetFullPath($Output)
if ($abs.StartsWith($root,[StringComparison]::OrdinalIgnoreCase) -or (Test-Path -LiteralPath $abs)) {
    throw 'Specify a fresh output folder outside this checkout.'
}
New-Item -ItemType Directory -Path $abs | Out-Null
if (!$SdkArchive) {
    $SdkArchive = Join-Path ([IO.Path]::GetTempPath()) 'Microsoft.Web.WebView2.1.0.2903.40.zip'
    Invoke-WebRequest -Uri 'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.2903.40/microsoft.web.webview2.1.0.2903.40.nupkg' -OutFile $SdkArchive
}
if ((Get-FileHash -LiteralPath $SdkArchive).Hash -ne 'EF128016DD1E51C59178C827ED5B8AA3322C57AFA8675D930F8109505542AD74') {throw 'Unexpected WebView2 SDK archive'}
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path $SdkArchive).Path)
try {
    foreach($path in 'lib/net462/Microsoft.Web.WebView2.Core.dll','lib/net462/Microsoft.Web.WebView2.WinForms.dll','runtimes/win-x64/native/WebView2Loader.dll','LICENSE.txt','NOTICE.txt') {
        $name=[IO.Path]::GetFileName($path)
        if ($name.EndsWith('.txt')) {$name='WebView2-'+$name}
        [IO.Compression.ZipFileExtensions]::ExtractToFile($archive.GetEntry($path),(Join-Path $abs $name))
    }
}finally{$archive.Dispose()}
Copy-Item -LiteralPath (Join-Path $root 'web') -Destination $abs -Recurse
Copy-Item -LiteralPath (Join-Path $root 'LICENSE') -Destination $abs
$png = [IO.File]::ReadAllBytes((Join-Path $root 'web/art/icon.png'))
$ico = Join-Path $abs 'OpenGame.ico'
$writer = [IO.BinaryWriter]::new([IO.File]::Create($ico))
try {
    $writer.Write([byte[]](0,0,1,0,1,0,192,192,0,0,1,0,32,0))
    $writer.Write([int]$png.Length)
    $writer.Write([int]22)
    $writer.Write($png)
}finally{$writer.Dispose()}
$compiler=Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
& $compiler /nologo /codepage:65001 /target:winexe /platform:x64 /optimize+ "/win32icon:$ico" "/out:$abs/OpenGame.exe" "/reference:$abs/Microsoft.Web.WebView2.Core.dll" "/reference:$abs/Microsoft.Web.WebView2.WinForms.dll" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll (Join-Path $PSScriptRoot 'OpenGame.cs')
if ($LASTEXITCODE -ne 0) {throw 'Windows build failed'}
[IO.Compression.ZipFile]::CreateFromDirectory($abs,($abs+'.zip'))
Get-FileHash -LiteralPath ($abs+'.zip')
