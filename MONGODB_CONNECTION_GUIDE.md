# Complete Guide: Creating and Connecting to MongoDB Database

## Table of Contents
1. [Option 1: Local MongoDB Setup](#option-1-local-mongodb-setup)
2. [Option 2: MongoDB Atlas (Cloud) Setup](#option-2-mongodb-atlas-cloud-setup)
3. [Connecting Your Application](#connecting-your-application)
4. [Verifying Connection](#verifying-connection)
5. [Troubleshooting](#troubleshooting)

---

## Option 1: Local MongoDB Setup

### Step 1: Install MongoDB

#### macOS (using Homebrew)
```bash
# Install Homebrew if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Add MongoDB tap
brew tap mongodb/brew

# Install MongoDB Community Edition
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify installation
mongosh --version
```

#### Windows
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Run the installer (.msi file)
3. Choose "Complete" installation
4. Install MongoDB as a Windows Service (recommended)
5. Install MongoDB Compass (GUI tool) - optional but helpful

#### Linux (Ubuntu/Debian)
```bash
# Import MongoDB public GPG key
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify installation
mongosh --version
```

### Step 2: Verify MongoDB is Running

```bash
# Check MongoDB status (macOS/Linux)
brew services list | grep mongodb  # macOS
# OR
sudo systemctl status mongod       # Linux

# Test connection
mongosh
# You should see: "Current Mongosh Log ID: ..."
# Type: exit to leave
```

### Step 3: Create Database (Automatic)

MongoDB creates databases automatically when you first insert data. However, you can verify it exists:

```bash
# Connect to MongoDB shell
mongosh

# List all databases
show dbs

# Switch to your database (creates it if it doesn't exist)
use apartment_billing

# Verify you're in the right database
db

# Exit
exit
```

---

## Option 2: MongoDB Atlas (Cloud) Setup

### Step 1: Create MongoDB Atlas Account

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with your email or use Google/GitHub
3. Verify your email address

### Step 2: Create a Cluster

1. **Choose a deployment option:**
   - Select "M0 FREE" (Free tier - perfect for development)
   - Choose a cloud provider (AWS, Google Cloud, or Azure)
   - Select a region closest to you
   - Click "Create"

2. **Wait for cluster creation** (takes 3-5 minutes)

### Step 3: Create Database User

1. Click "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter:
   - Username: `apartment_admin` (or your choice)
   - Password: Generate a secure password (save it!)
5. Set user privileges: "Atlas admin" (for full access)
6. Click "Add User"

### Step 4: Configure Network Access

1. Click "Network Access" in the left sidebar
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (0.0.0.0/0)
   - **Note:** For production, add only your server's IP address
4. Click "Confirm"

### Step 5: Get Connection String

1. Click "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" as the driver
5. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your database user credentials
7. Add your database name at the end:
   ```
   mongodb+srv://apartment_admin:yourpassword@cluster0.xxxxx.mongodb.net/apartment_billing?retryWrites=true&w=majority
   ```

---

## Connecting Your Application

### Step 1: Update .env File

Navigate to your `server/` directory and update the `.env` file:

#### For Local MongoDB:
```env
MONGO_URI=mongodb://127.0.0.1:27017/apartment_billing
JWT_SECRET=your_secret_key_here
PORT=4000
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=Admin@123
SEED_RESIDENT_EMAIL=resident@example.com
SEED_RESIDENT_PASSWORD=Resident@123
```

#### For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://apartment_admin:yourpassword@cluster0.xxxxx.mongodb.net/apartment_billing?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
PORT=4000
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=Admin@123
SEED_RESIDENT_EMAIL=resident@example.com
SEED_RESIDENT_PASSWORD=Resident@123
```

**Important:** 
- Replace `yourpassword` with your actual database user password
- Replace `cluster0.xxxxx` with your actual cluster address
- Keep the database name `apartment_billing` at the end

### Step 2: Test Connection

```bash
cd server
npm run dev
```

You should see:
```
Connected to MongoDB
Server listening on port 4000
```

### Step 3: Populate Database

```bash
cd server
npm run seed
```

This will create:
- Admin and resident users
- Sample apartments
- Sample bills and payments

---

## Verifying Connection

### Method 1: Using MongoDB Shell

#### Local MongoDB:
```bash
mongosh apartment_billing
```

#### MongoDB Atlas:
```bash
mongosh "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/apartment_billing"
```

Then in the shell:
```javascript
// List collections
show collections

// Count documents
db.users.countDocuments()
db.apartments.countDocuments()
db.bills.countDocuments()
db.payments.countDocuments()

// View sample data
db.users.find().pretty()
db.apartments.find().pretty()

// Exit
exit
```

### Method 2: Using MongoDB Compass (GUI Tool)

1. Download MongoDB Compass: https://www.mongodb.com/try/download/compass
2. Install and open Compass
3. **For Local:** Enter: `mongodb://127.0.0.1:27017`
4. **For Atlas:** Paste your connection string
5. Click "Connect"
6. Browse your database and collections visually

### Method 3: Test via API

```bash
# Start your server
cd server
npm run dev

# In another terminal, test the health endpoint
curl http://localhost:4000/api/health

# Should return: {"status":"ok"}
```

---

## Troubleshooting

### Issue: "Connection refused" or "ECONNREFUSED"

**Local MongoDB:**
```bash
# Check if MongoDB is running
brew services list | grep mongodb  # macOS
sudo systemctl status mongod       # Linux

# Start MongoDB if not running
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

**MongoDB Atlas:**
- Verify your IP address is whitelisted in Network Access
- Check your connection string is correct
- Verify username and password are correct

### Issue: "Authentication failed"

**Solutions:**
- Double-check username and password in connection string
- Ensure database user exists in MongoDB Atlas
- Verify user has proper permissions

### Issue: "IP not whitelisted" (Atlas only)

**Solution:**
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Add your current IP or use "Allow Access from Anywhere" (0.0.0.0/0) for development

### Issue: "Database name not found"

**Solution:**
- MongoDB creates databases automatically when you insert data
- Run the seed script: `npm run seed`
- The database will be created automatically

### Issue: Connection String Format

**Correct format for Local:**
```
mongodb://127.0.0.1:27017/apartment_billing
```

**Correct format for Atlas:**
```
mongodb+srv://username:password@cluster.mongodb.net/apartment_billing?retryWrites=true&w=majority
```

**Common mistakes:**
- Missing database name at the end
- Incorrect password encoding (use URL encoding for special characters)
- Missing `mongodb+srv://` prefix for Atlas

---

## Quick Reference

### Connection Strings

**Local MongoDB:**
```
mongodb://127.0.0.1:27017/apartment_billing
```

**MongoDB Atlas:**
```
mongodb+srv://username:password@cluster.mongodb.net/apartment_billing?retryWrites=true&w=majority
```

### Useful Commands

```bash
# Start MongoDB (macOS)
brew services start mongodb-community

# Stop MongoDB (macOS)
brew services stop mongodb-community

# Restart MongoDB (macOS)
brew services restart mongodb-community

# Connect to MongoDB shell
mongosh apartment_billing

# View MongoDB logs (macOS)
tail -f /usr/local/var/log/mongodb/mongo.log
```

### Environment Variables

Make sure your `.env` file has:
```env
MONGO_URI=your_connection_string_here
JWT_SECRET=your_secret_key
PORT=4000
```

---

## Next Steps

1. ✅ Choose your MongoDB setup (Local or Atlas)
2. ✅ Install and configure MongoDB
3. ✅ Update `.env` file with connection string
4. ✅ Test connection with `npm run dev`
5. ✅ Populate database with `npm run seed`
6. ✅ Start building your application!

For more help, visit:
- MongoDB Documentation: https://docs.mongodb.com/
- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/
- Mongoose Documentation: https://mongoosejs.com/docs/

