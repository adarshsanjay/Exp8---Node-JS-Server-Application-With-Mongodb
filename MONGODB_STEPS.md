# Step-by-Step: Create and Connect to MongoDB Database

## 🎯 Choose Your Setup Method

**Option 1: Local MongoDB** (Recommended for development - runs on your computer)
**Option 2: MongoDB Atlas** (Cloud - free tier available)

---

## 📋 OPTION 1: Local MongoDB Setup

### Step 1: Install MongoDB

#### On macOS:
```bash
# Open Terminal and run:
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### On Windows:
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer (.msi file)
3. Choose "Complete" installation
4. Install as Windows Service

#### On Linux (Ubuntu/Debian):
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Step 2: Verify MongoDB is Running
```bash
# Test connection
mongosh --eval "db.version()"
# Should show version number (e.g., 8.2.1)
```

### Step 3: Configure Your Application

1. **Navigate to server directory:**
   ```bash
   cd "/Users/adarsh/Web Tech Project/server"
   ```

2. **Check if .env file exists:**
   ```bash
   ls -la .env
   ```

3. **Create/Update .env file:**
   ```bash
   # Create or edit .env file
   nano .env
   # OR use any text editor
   ```

4. **Add these lines to .env:**
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/apartment_billing
   JWT_SECRET=your_secret_key_change_this
   PORT=4000
   SEED_ADMIN_EMAIL=admin@example.com
   SEED_ADMIN_PASSWORD=Admin@123
   SEED_RESIDENT_EMAIL=resident@example.com
   SEED_RESIDENT_PASSWORD=Resident@123
   ```

5. **Save the file** (Ctrl+X, then Y, then Enter if using nano)

### Step 4: Test Connection
```bash
cd "/Users/adarsh/Web Tech Project/server"
npm run dev
```

**Expected output:**
```
Connected to MongoDB
Server listening on port 4000
```

### Step 5: Create Database with Sample Data
```bash
# In the server directory
npm run seed
```

**Expected output:**
```
✓ Created admin: admin@example.com
✓ Created resident: john@example.com
✓ Created apartment: 101
✓ Created bill for apartment 101: BILL-000001
✓ Seed complete!
```

---

## ☁️ OPTION 2: MongoDB Atlas (Cloud) Setup

### Step 1: Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Click "Try Free"
3. Sign up with email or Google/GitHub
4. Verify your email

### Step 2: Create a Free Cluster
1. After login, click "Build a Database"
2. Choose **"M0 FREE"** (Free tier)
3. Select cloud provider: **AWS** (or any)
4. Select region closest to you
5. Click **"Create"**
6. Wait 3-5 minutes for cluster creation

### Step 3: Create Database User
1. Click **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter:
   - **Username**: `apartment_admin`
   - **Password**: Click "Autogenerate Secure Password" (SAVE THIS PASSWORD!)
5. User Privileges: **"Atlas admin"**
6. Click **"Add User"**

### Step 4: Configure Network Access
1. Click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - This adds: `0.0.0.0/0`
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Click **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Driver: **"Node.js"**
5. Version: **"5.5 or later"**
6. **Copy the connection string** (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Connection String
1. Replace `<username>` with your database username (e.g., `apartment_admin`)
2. Replace `<password>` with your database password
3. Add database name before the `?`:
   ```
   mongodb+srv://apartment_admin:yourpassword@cluster0.xxxxx.mongodb.net/apartment_billing?retryWrites=true&w=majority
   ```

### Step 7: Configure Your Application
1. **Navigate to server directory:**
   ```bash
   cd "/Users/adarsh/Web Tech Project/server"
   ```

2. **Update .env file:**
   ```env
   MONGO_URI=mongodb+srv://apartment_admin:yourpassword@cluster0.xxxxx.mongodb.net/apartment_billing?retryWrites=true&w=majority
   JWT_SECRET=your_secret_key_change_this
   PORT=4000
   SEED_ADMIN_EMAIL=admin@example.com
   SEED_ADMIN_PASSWORD=Admin@123
   SEED_RESIDENT_EMAIL=resident@example.com
   SEED_RESIDENT_PASSWORD=Resident@123
   ```
   **Important:** Replace `yourpassword` and `cluster0.xxxxx` with your actual values!

### Step 8: Test Connection
```bash
cd "/Users/adarsh/Web Tech Project/server"
npm run dev
```

**Expected output:**
```
Connected to MongoDB
Server listening on port 4000
```

### Step 9: Create Database with Sample Data
```bash
npm run seed
```

---

## ✅ Verification Steps

### Check Database Connection
```bash
# Test API health endpoint
curl http://localhost:4000/api/health
# Should return: {"status":"ok"}
```

### View Database Contents (Local MongoDB)
```bash
# Connect to MongoDB shell
mongosh apartment_billing

# List collections
show collections

# Count documents
db.users.countDocuments()
db.apartments.countDocuments()
db.bills.countDocuments()
db.payments.countDocuments()

# View sample data
db.users.find().pretty()
db.apartments.find().pretty()

# Exit
exit
```

### View Database Contents (MongoDB Atlas)
1. Go to MongoDB Atlas dashboard
2. Click "Browse Collections"
3. Select your cluster
4. View collections: users, apartments, bills, payments

---

## 🚨 Troubleshooting

### Problem: "Connection refused"
**Solution:**
```bash
# Check if MongoDB is running (macOS)
brew services list | grep mongodb

# Start MongoDB if not running
brew services start mongodb-community
```

### Problem: "Authentication failed" (Atlas)
**Solutions:**
- Double-check username and password in connection string
- Verify database user exists in Atlas
- Make sure password doesn't have special characters (or URL-encode them)

### Problem: "IP not whitelisted" (Atlas)
**Solution:**
- Go to Atlas → Network Access
- Add IP: `0.0.0.0/0` (for development)

### Problem: "Database name not found"
**Solution:**
- MongoDB creates databases automatically
- Just run: `npm run seed`
- Database will be created on first data insert

---

## 📝 Quick Reference

### Connection Strings

**Local:**
```
mongodb://127.0.0.1:27017/apartment_billing
```

**Atlas:**
```
mongodb+srv://username:password@cluster.mongodb.net/apartment_billing?retryWrites=true&w=majority
```

### Important Files
- `.env` file location: `/Users/adarsh/Web Tech Project/server/.env`
- Database name: `apartment_billing`
- Default port: `4000`

### Default Login Credentials (After Seeding)
- **Admin**: admin@example.com / Admin@123
- **Resident**: resident@example.com / Resident@123

---

## 🎉 You're Done!

Once you see "Connected to MongoDB" and the seed script completes successfully, your database is ready to use!

**Next Steps:**
1. Start the server: `cd server && npm run dev`
2. Start the client: `cd client && npm run dev`
3. Visit: http://localhost:5173
4. Login and start using the application!

