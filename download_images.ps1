[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$players = @{
    "mbappe" = "Kylian_Mbapp%C3%A9"
    "haaland" = "Erling_Haaland"
    "bellingham" = "Jude_Bellingham"
    "gavi" = "Gavi_(footballer)"
    "rice" = "Declan_Rice"
    "caicedo" = "Mois%C3%A9s_Caicedo"
    "kane" = "Harry_Kane"
    "davies" = "Alphonso_Davies"
    "araujo" = "Ronald_Ara%C3%BAjo"
    "wirtz" = "Florian_Wirtz"
    "vinicius" = "Vin%C3%ADcius_J%C3%BAnior"
    "saka" = "Bukayo_Saka"
}

$headers = @{
    "User-Agent" = "FinalScoreBot/1.0 (test@example.com)"
}

foreach ($key in $players.Keys) {
    $title = $players[$key]
    $url = "https://en.wikipedia.org/w/api.php?action=query&titles=$title&prop=pageimages&format=json&pithumbsize=500"
    
    try {
        $response = Invoke-RestMethod -Uri $url -Headers $headers
        $pages = $response.query.pages
        
        $page = $pages.PSObject.Properties | Select-Object -First 1 | ForEach-Object { $_.Value }
        
        if ($page.thumbnail.source) {
            $imgUrl = $page.thumbnail.source
            $destPath = Join-Path (Get-Location) "assets\$key.jpg"
            Invoke-WebRequest -Uri $imgUrl -OutFile $destPath -Headers $headers
            Write-Host "SUCCESS: Downloaded $key"
        } else {
            Write-Host "WARNING: No image for $key"
        }
    } catch {
        Write-Host "ERROR: Failed for $($key): $_"
    }
    Start-Sleep -Seconds 1
}
