#!/bin/bash

# Check if inside a Git repository
if ! git rev-parse --is-inside-work-tree > /dev/null 2>&1
then
    echo "❌ Error: Not a Git repository."
    exit 1
fi

# Get current branch name
branch=$(git branch --show-current)
echo "📌 Current Branch: $branch"

# Check for uncommitted changes
if [[ -n $(git status --porcelain) ]]
then
    echo "⚠ Uncommitted changes detected."

    read -p "Enter commit message: " message

    git add .
    git commit -m "$message"

    echo "✅ Changes committed successfully."
else
    echo "✔ No uncommitted changes."
fi

echo ""
echo "📜 Last 5 commits:"
git log --oneline -5

