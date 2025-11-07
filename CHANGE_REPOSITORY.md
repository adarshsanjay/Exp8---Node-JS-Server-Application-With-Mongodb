# How to Upload to a Different GitHub Repository

## Option 1: Change Existing Remote (Recommended)

### Step 1: Remove Current Remote
```bash
cd "/Users/adarsh/Web Tech Project"
git remote remove origin
```

### Step 2: Add New Remote
```bash
# Replace with your new repository URL
git remote add origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git
```

### Step 3: Verify Remote
```bash
git remote -v
```

### Step 4: Push to New Repository
```bash
git push -u origin main
```

---

## Option 2: Add Multiple Remotes

If you want to keep the old remote and add a new one:

```bash
# Keep old remote as 'origin'
# Add new remote with a different name
git remote add new-origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git

# Push to new remote
git push -u new-origin main
```

---

## Option 3: Create New Repository First

### On GitHub Website:
1. Go to https://github.com/new
2. Repository name: `apartment-maintenance-portal` (or your choice)
3. Description: "Full-stack apartment maintenance billing portal"
4. Choose **Public** or **Private**
5. **Don't** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Then Connect:
```bash
cd "/Users/adarsh/Web Tech Project"

# Remove old remote
git remote remove origin

# Add new remote (replace with your new repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git

# Push to new repository
git push -u origin main
```

---

## Quick Commands

### Change Remote URL
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git
```

### View Current Remote
```bash
git remote -v
```

### Push to New Repository
```bash
git push -u origin main
```

---

## Complete Example

```bash
# 1. Navigate to project
cd "/Users/adarsh/Web Tech Project"

# 2. Check current remote
git remote -v

# 3. Change to new repository
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git

# 4. Verify
git remote -v

# 5. Add all changes
git add .

# 6. Commit
git commit -m "Initial commit: Apartment Maintenance Portal"

# 7. Push to new repository
git push -u origin main
```

---

## If Repository Doesn't Exist Yet

### Create on GitHub:
1. Visit: https://github.com/new
2. Fill in repository details
3. **Don't** add README, .gitignore, or license
4. Click "Create repository"

### Then run:
```bash
cd "/Users/adarsh/Web Tech Project"
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git
git push -u origin main
```

---

## Troubleshooting

### "Repository not found"
- Check the repository URL is correct
- Make sure the repository exists on GitHub
- Verify you have access to the repository

### "Permission denied"
- Use Personal Access Token instead of password
- Generate token at: https://github.com/settings/tokens

### "Updates were rejected"
If the new repository has commits:
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## Need Help?

Share your new repository URL and I can help you set it up!

