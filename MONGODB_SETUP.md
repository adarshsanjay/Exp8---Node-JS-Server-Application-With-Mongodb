# MongoDB Connection Guide

## Option 1: Local MongoDB (Recommended for Development)

### Step 1: Install MongoDB
If you don't have MongoDB installed locally:

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
Download and install from: https://www.mongodb.com/try/download/community

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Verify MongoDB is Running
```bash
# Check if MongoDB is running
mongosh --eval "db.version()"
# Or
mongo --eval "db.version()"
```

### Step 3: Configure .env File
Update the `.env` file in the `server/` directory:

```env
MONGO_URI=mongodb://127.0.0.1:27017/apartment_billing
JWT_SECRET=your_secret_key_here
PORT=4000
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=Admin@123
SEED_RESIDENT_EMAIL=resident@example.com
SEED_RESIDENT_PASSWORD=Resident@123
```

---

## Option 2: MongoDB Atlas (Cloud Database)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (Free tier M0 is sufficient)

### Step 2: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### Step 3: Configure Database Access
1. Go to "Database Access" in Atlas
2. Create a database user with username and password
3. Note: Remember this username and password!

### Step 4: Configure Network Access
1. Go to "Network Access" in Atlas
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your IP

### Step 5: Update .env File
Replace the connection string in `.env`:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/apartment_billing?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
PORT=4000
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=Admin@123
SEED_RESIDENT_EMAIL=resident@example.com
SEED_RESIDENT_PASSWORD=Resident@123
```

**Important:** Replace `username`, `password`, and `cluster` with your actual Atlas credentials.

---

## Step 4: Populate Database with Sample Data

Once MongoDB is connected, run the seed script to create sample data:

```bash
cd server
npm run seed
```

This will create:
- 1 Admin user
- 5 Resident users
- 8 Apartments (some occupied, some vacant)
- Sample bills for current and previous month
- Sample payments

---

## Step 5: Verify Connection

### Test the Connection
Start the server to verify the connection:

```bash
cd server
npm run dev
```

You should see: `Connected to MongoDB Atlas` or `Connected to MongoDB`

### Test the API
```bash
# Health check
curl http://localhost:4000/api/health

# Should return: {"status":"ok"}
```

---

## Troubleshooting

### Connection Error: "MongoServerError: Authentication failed"
- Check your username and password in the connection string
- Verify database user exists in MongoDB Atlas

### Connection Error: "ECONNREFUSED"
- Make sure MongoDB is running locally
- Check if the port (27017) is correct
- Verify firewall settings

### Connection Error: "IP not whitelisted" (Atlas)
- Add your IP address to MongoDB Atlas Network Access
- Or use "Allow Access from Anywhere" for development

### Database Name
The database name in the connection string is `apartment_billing`. MongoDB will create it automatically when you first insert data.

---

## Default Credentials (After Seeding)

**Admin:**
- Email: `admin@example.com`
- Password: `Admin@123`

**Residents:**
- Email: `resident@example.com`
- Password: `Resident@123`
- Other: `john@example.com`, `jane@example.com`, `bob@example.com`, `alice@example.com`
- Password for all: `Resident@123`

