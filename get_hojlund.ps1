$headers = @{'User-Agent'='AntigravityBot/1.0 (contact@example.com)'}
$url = "https://da.wikipedia.org/w/api.php?action=query&titles=Rasmus_Højlund&prop=pageimages&format=json&pithumbsize=500"
$response = Invoke-RestMethod -Uri $url -Headers $headers
$response.query.pages.PSObject.Properties.Value.thumbnail.source
