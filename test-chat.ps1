# Test 1: Simple hello
$body1 = @{message="hello"} | ConvertTo-Json
$result1 = Invoke-RestMethod -Uri 'http://localhost:3000/chat' -Method Post -Body $body1 -ContentType 'application/json'
Write-Host "Test 1 - hello:"
Write-Host $result1.reply
Write-Host ""

# Test 2: Name
$body2 = @{message="my name is John"} | ConvertTo-Json
$result2 = Invoke-RestMethod -Uri 'http://localhost:3000/chat' -Method Post -Body $body2 -ContentType 'application/json'
Write-Host "Test 2 - my name is John:"
Write-Host $result2.reply
Write-Host ""

# Test 3: Using the name
$body3 = @{message="what is my name?"} | ConvertTo-Json
$result3 = Invoke-RestMethod -Uri 'http://localhost:3000/chat' -Method Post -Body $body3 -ContentType 'application/json'
Write-Host "Test 3 - what is my name?:"
Write-Host $result3.reply
