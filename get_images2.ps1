$headers = @{'User-Agent'='AntigravityBot/1.0 (contact@example.com)'}
$players = @('Vitinha_(footballer,_born_2000)', 'Désiré_Doué')
foreach ($player in $players) {
    $url = "https://en.wikipedia.org/w/api.php?action=query&titles=$player&prop=pageimages&format=json&pithumbsize=500"
    $response = Invoke-RestMethod -Uri $url -Headers $headers
    $pages = $response.query.pages
    foreach ($prop in $pages.PSObject.Properties) {
        $imgUrl = $prop.Value.thumbnail.source
        Write-Host "$player : $imgUrl"
    }
}
