cd "c:\Users\Joshua\Desktop\Recipe-Book"
$env:GIT_EDITOR = $null
$env:EDITOR = $null
git reset --soft 8b9ae66
git commit --no-edit -m "Initial commit"
git push --force
