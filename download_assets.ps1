# Read Manus storage variables from environment
$forgeBaseUrl = $env:BUILT_IN_FORGE_API_URL
$forgeKey = $env:BUILT_IN_FORGE_API_KEY

if (-not $forgeBaseUrl -or -not $forgeKey) {
    Write-Host "Error: BUILT_IN_FORGE_API_URL or BUILT_IN_FORGE_API_KEY environment variables are not set in this terminal." -ForegroundColor Red
    Write-Host "Please make sure you are running this script inside the terminal provided by the Manus interface." -ForegroundColor Yellow
    Exit
}

# Ensure the destination directory exists
$destDir = "client/public"
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir | Out-Null
}

$assets = @{
    "infyskill-dawn-silk_c0d144c1.jpg" = "dawn.jpg"
    "infyskill-qutub-minar_1e560d92.jpg" = "qutub.jpg"
    "infyskill-india-gate_291f9750.jpg" = "gate.jpg"
    "infyskill-future_3e95c900.jpg" = "future.jpg"
    "infyskill-mark-clean_34f84b33.png" = "logo.png"
    "indi2_cc5a03ff.mp4" = "indi2.mp4"
}

foreach ($key in $assets.Keys) {
    $localName = $assets[$key]
    $localPath = Join-Path $destDir $localName
    Write-Host "Downloading $key -> $localPath ..." -NoNewline
    
    try {
        # Get presigned URL
        $headers = @{ "Authorization" = "Bearer $forgeKey" }
        $apiUrl = "$($forgeBaseUrl.TrimEnd('/'))/v1/storage/presign/get?path=$key"
        
        $response = Invoke-RestMethod -Uri $apiUrl -Headers $headers -Method Get
        $downloadUrl = $response.url
        
        if ($downloadUrl) {
            # Download file
            Invoke-WebRequest -Uri $downloadUrl -OutFile $localPath
            Write-Host " Success!" -ForegroundColor Green
        } else {
            Write-Host " Failed (no download URL returned)" -ForegroundColor Red
        }
    } catch {
        Write-Host " Failed: $_" -ForegroundColor Red
    }
}
Write-Host "All assets downloaded successfully! You can now commit and push." -ForegroundColor Green
