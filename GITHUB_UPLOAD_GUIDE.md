# How to Upload to GitHub Repository

Your project is already connected to GitHub: `https://github.com/adarshsanjay/Web-Tech-IA3-Project.git`

## Quick Steps

### 1. Review Changes
```bash
cd "/Users/adarsh/Web Tech Project"
git status
```

### 2. Add Files to Staging
```bash
# Add all changes
git add .

# OR add specific files
git add client/
git add server/
git add README.md
```

### 3. Commit Changes
```bash
git commit -m "Update: Apartment Maintenance Portal - Complete implementation with UI improvements"
```

### 4. Push to GitHub
```bash
git push origin main
```

---

## Detailed Instructions

### Step 1: Check Current Status
```bash
cd "/Users/adarsh/Web Tech Project"
git status
```

This shows:
- Modified files
- Untracked files
- Files ready to commit

### Step 2: Create/Update .gitignore (Already Done)
The `.gitignore` file has been created to exclude:
- `node_modules/` - Dependencies
- `.env` files - Sensitive environment variables
- `.DS_Store` - macOS system files
- Build outputs

**Important:** Make sure `.env` files are NOT committed (they contain sensitive data like MongoDB connection strings and JWT secrets).

### Step 3: Add Files
```bash
# Add all changes
git add .

# OR selectively add files
git add client/src/
git add server/src/
git add README.md
git add .gitignore
```

### Step 4: Commit Changes
```bash
git commit -m "Your commit message here"
```

**Good commit messages:**
- `"feat: Complete apartment maintenance billing portal"`
- `"update: Add modern UI theme and styling"`
- `"fix: Update API endpoints and authentication"`
- `"docs: Update README with setup instructions"`

### Step 5: Push to GitHub
```bash
git push origin main
```

If you're prompted for credentials:
- Use a **Personal Access Token** (not your password)
- Generate one at: https://github.com/settings/tokens

---

## If You Need to Create a New Repository

### Option A: Create on GitHub Website
1. Go to https://github.com/new
2. Repository name: `apartment-maintenance-portal`
3. Description: "Full-stack apartment maintenance billing portal"
4. Choose Public or Private
5. **Don't** initialize with README (you already have one)
6. Click "Create repository"

### Option B: Connect Existing Local Repo
```bash
cd "/Users/adarsh/Web Tech Project"

# If not already a git repo
git init

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Add, commit, and push
git add .
git commit -m "Initial commit: Apartment Maintenance Portal"
git branch -M main
git push -u origin main
```

---

## Common Commands

### View Changes
```bash
git status          # See what's changed
git diff            # See detailed changes
git log             # See commit history
```

### Undo Changes
```bash
# Unstage files (keep changes)
git reset HEAD <file>

# Discard changes to a file
git restore <file>

# Discard all uncommitted changes
git restore .
```

### Update from Remote
```bash
git pull origin main
```

### Create a New Branch
```bash
git checkout -b feature/new-feature
git push -u origin feature/new-feature
```

---

## Important Notes

### ⚠️ Never Commit:
- `.env` files (contain secrets)
- `node_modules/` (too large, can be reinstalled)
- Database files
- Personal API keys or tokens

### ✅ Always Commit:
- Source code (`.js`, `.jsx`, `.css`, etc.)
- Configuration files (without secrets)
- Documentation (README.md)
- `.gitignore`

---

## Troubleshooting

### "Permission Denied"
- Use Personal Access Token instead of password
- Check your GitHub account permissions

### "Remote Already Exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
```

### "Updates Were Rejected"
```bash
# Pull latest changes first
git pull origin main --rebase
# Then push
git push origin main
```

### "Large File Warning"
If you accidentally committed large files:
```bash
# Remove from git history
git rm --cached <large-file>
git commit -m "Remove large file"
git push origin main
```

---

## Your Current Repository
- **Remote URL:** https://github.com/adarshsanjay/Web-Tech-IA3-Project.git
- **Branch:** main
- **Status:** Connected and ready to push

---

## Quick Push Command
```bash
cd "/Users/adarsh/Web Tech Project"
git add .
git commit -m "Update: Apartment Maintenance Portal - Complete implementation"
git push origin main
```

That's it! Your code will be on GitHub. 🚀

