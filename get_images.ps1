$headers = @{'User-Agent'='AntigravityBot/1.0 (contact@example.com)'}
$players = @('Rasmus_Højlund', 'Dominik_Szoboszlai', 'Sandro_Tonali')
foreach ($player in $players) {
    $url = "https://en.wikipedia.org/w/api.php?action=query&titles=$player&prop=pageimages&format=json&pithumbsize=500"
    $response = Invoke-RestMethod -Uri $url -Headers $headers
    $pages = $response.query.pages
    foreach ($prop in $pages.PSObject.Properties) {
        $imgUrl = $prop.Value.thumbnail.source
        Write-Host "$player : $imgUrl"
    }
}
