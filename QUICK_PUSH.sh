#!/bin/bash
# Quick script to push changes to GitHub

cd "/Users/adarsh/Web Tech Project"

echo "📋 Checking git status..."
git status --short

echo ""
echo "📦 Adding files to staging..."
git add .

echo ""
echo "💾 Committing changes..."
git commit -m "Update: Apartment Maintenance Portal - Complete implementation with modern UI"

echo ""
echo "🚀 Pushing to GitHub..."
git push origin main

echo ""
echo "✅ Done! Check your repository at:"
echo "   https://github.com/adarshsanjay/Web-Tech-IA3-Project"

