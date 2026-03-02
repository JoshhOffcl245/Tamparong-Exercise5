#!/bin/bash
cd "/c/Users/Joshua/Desktop/Recipe-Book"
git reset --soft 8b9ae66
git commit --no-edit -m "Initial commit"
git push --force-with-lease=main
