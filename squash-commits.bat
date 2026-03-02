@echo off
cd /d "c:\Users\Joshua\Desktop\Recipe-Book"
git reset --soft 8b9ae66 2>&1
git status 2>&1
git commit --no-edit -m "Initial commit" 2>&1
git push --force 2>&1
