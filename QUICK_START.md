# 🚀 Quick Start - MySQL Setup for Kiraanam

## Step-by-Step MySQL Configuration

### Option 1: Local MySQL (Development)

#### For macOS:

```bash
# 1. Install MySQL via Homebrew
brew install mysql

# 2. Start MySQL service
brew services start mysql

# 3. Login to MySQL (default password is empty)
mysql -u root

# 4. Create database and user
CREATE DATABASE kiraanam_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'kiraanam_user'@'localhost' IDENTIFIED BY 'your_password_here';
GRANT ALL PRIVILEGES ON kiraanam_db.* TO 'kiraanam_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### For Windows:

```bash
# 1. Download MySQL from: https://dev.mysql.com/downloads/installer/
# 2. Run installer and follow wizard
# 3. Open MySQL Command Line Client
# 4. Enter root password
# 5. Run these commands:

CREATE DATABASE kiraanam_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'kiraanam_user'@'localhost' IDENTIFIED BY 'your_password_here';
GRANT ALL PRIVILEGES ON kiraanam_db.* TO 'kiraanam_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

#### For Linux (Ubuntu/Debian):

```bash
# 1. Install MySQL
sudo apt update
sudo apt install mysql-server

# 2. Start MySQL service
sudo systemctl start mysql
sudo systemctl enable mysql

# 3. Secure installation (optional but recommended)
sudo mysql_secure_installation

# 4. Login and create database
sudo mysql

CREATE DATABASE kiraanam_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'kiraanam_user'@'localhost' IDENTIFIED BY 'your_password_here';
GRANT ALL PRIVILEGES ON kiraanam_db.* TO 'kiraanam_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Option 2: Cloud MySQL (Production Recommended)

#### PlanetScale (Free Tier Available):
1. Sign up at https://planetscale.com
2. Create new database → Name it "kiraanam"
3. Click "Connect" → Get connection string
4. Copy the connection string (already formatted)

#### AWS RDS:
1. Go to AWS Console → RDS
2. Create database → Choose MySQL
3. Select "Free tier" template
4. Note: DB endpoint, username, password
5. Format: `mysql://username:password@endpoint:3306/kiraanam_db`

## Configure Your Project

### Step 1: Update Environment Variables

Create/update your `.env` file:

```bash
# Copy example file
cp .env.example .env

# Then edit .env with your favorite editor:
# nano .env
# or
# code .env
```

Add your database URL:

```env
# For Local MySQL:
DATABASE_URL="mysql://kiraanam_user:your_password_here@localhost:3306/kiraanam_db"

# For PlanetScale:
DATABASE_URL="mysql://username:password@host.us-east-2.psdb.cloud/kiraanam_db?sslaccept=strict"

# For AWS RDS:
DATABASE_URL="mysql://admin:password@endpoint.region.rds.amazonaws.com:3306/kiraanam_db"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Generate Prisma Client

```bash
npx prisma generate
```

### Step 4: Push Database Schema

```bash
# This creates all tables in your database
npx prisma db push
```

You should see output like:
```
✔ Generated Prisma Client
Your database is now in sync with your Prisma schema.
```

### Step 5: (Optional) Seed Database

If you have seed data:

```bash
npx prisma db seed
```

### Step 6: Start Development Server

```bash
npm run dev
```

### Step 7: View Database (Optional)

Open Prisma Studio to view/edit data:

```bash
npx prisma studio
```

This opens a web interface at: http://localhost:5555

## Verify Everything Works

1. **Check MySQL Connection:**
   ```bash
   mysql -h localhost -u kiraanam_user -p
   # Enter your password
   USE kiraanam_db;
   SHOW TABLES;
   ```

   You should see:
   - Account
   - Customer
   - DebtHistory
   - Payment
   - Product
   - Session
   - Transaction
   - TransactionItem
   - User
   - VerificationToken

2. **Visit Application:**
   - Open browser: http://localhost:3000
   - You should see the beautiful new dashboard!

## Common Issues & Solutions

### Issue: "Access denied for user"
**Solution:**
```sql
# Reset user password
mysql -u root -p
ALTER USER 'kiraanam_user'@'localhost' IDENTIFIED BY 'new_password';
FLUSH PRIVILEGES;
```

### Issue: "Can't connect to MySQL server"
**Solution:**
```bash
# Check if MySQL is running
# macOS:
brew services list

# Linux:
sudo systemctl status mysql

# Windows: Check Services app
```

### Issue: "Database does not exist"
**Solution:**
```bash
mysql -u root -p
CREATE DATABASE kiraanam_db;
```

### Issue: "Table already exists"
**Solution:**
```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset
```

## Production Deployment Checklist

- [ ] Use cloud MySQL (PlanetScale, AWS RDS, Azure)
- [ ] Enable SSL/TLS connections
- [ ] Set strong database password
- [ ] Configure firewall rules (allow only your servers)
- [ ] Set up automated backups
- [ ] Use connection pooling
- [ ] Monitor database performance
- [ ] Set up database replicas (for high availability)

## Database URL Formats

```bash
# Local MySQL
mysql://username:password@localhost:3306/database_name

# Remote MySQL
mysql://username:password@host:port/database_name

# With SSL (PlanetScale)
mysql://username:password@host/database?sslaccept=strict

# With SSL (AWS RDS)
mysql://username:password@host:3306/database?ssl-mode=REQUIRED
```

## Useful Commands

```bash
# View Prisma schema
cat prisma/schema.prisma

# Generate Prisma Client
npx prisma generate

# Push schema changes
npx prisma db push

# Create migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Open Prisma Studio
npx prisma studio

# Reset database (WARNING: Deletes data)
npx prisma migrate reset

# View database status
npx prisma db pull
```

## Environment Variables Reference

```env
# Database (Required)
DATABASE_URL="mysql://user:pass@host:port/db"

# Authentication (Required)
AUTH_SECRET="generate-with-openssl-rand-base64-32"

# OAuth (Optional)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
AUTH_FACEBOOK_ID=""
AUTH_FACEBOOK_SECRET=""

# Firebase (Optional)
NEXT_PUBLIC_FIREBASE_API_KEY=""
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
NEXT_PUBLIC_FIREBASE_PROJECT_ID=""
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=""
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=""
NEXT_PUBLIC_FIREBASE_APP_ID=""
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=""
```

## Next Steps

1. ✅ Set up MySQL database
2. ✅ Update `.env` file
3. ✅ Run `npx prisma db push`
4. ✅ Start development server
5. 🎉 Enjoy your beautiful Kiraanam dashboard!

## Need Help?

- 📚 Read: MYSQL_SETUP_GUIDE.md (detailed guide)
- 📖 Check: README.md (project documentation)
- 🔗 Prisma Docs: https://www.prisma.io/docs
- 🔗 MySQL Docs: https://dev.mysql.com/doc/

---

**Ready to go!** Your modern, beautiful Kiraanam dashboard is waiting! 🚀✨
