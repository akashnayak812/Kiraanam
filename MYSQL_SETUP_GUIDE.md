# MySQL Database Setup Guide for Kiraanam

## 🎯 Overview

Your Kiraanam application has been updated to use MySQL database instead of SQLite. This guide will help you set up and configure MySQL for your application.

## 📦 What's Changed

### 1. **Prisma Schema Updated**
- Changed from SQLite to MySQL provider
- Database schema includes:
  - **Customer**: Store customer information and credit details
  - **Product**: Manage inventory items
  - **Transaction**: Track sales and purchases
  - **TransactionItem**: Individual line items in transactions
  - **Payment**: Record payment history
  - **DebtHistory**: Track customer debt changes
  - **User**: User authentication and management
  - **Account & Session**: NextAuth.js authentication tables

### 2. **Modern UI Theme**
- ✨ Beautiful light theme with gradient accents
- 🎨 Glass-morphism effects
- 📊 Interactive stats cards with animations
- 🎯 Modern color palette (Indigo, Purple, Cyan gradients)
- 💫 Smooth transitions and hover effects

## 🚀 MySQL Setup Instructions

### Option 1: Local MySQL Installation

#### On macOS:
```bash
# Install MySQL using Homebrew
brew install mysql

# Start MySQL service
brew services start mysql

# Secure your MySQL installation
mysql_secure_installation

# Login to MySQL
mysql -u root -p
```

#### On Windows:
1. Download MySQL Installer from [mysql.com](https://dev.mysql.com/downloads/installer/)
2. Run the installer and select "Developer Default"
3. Follow the installation wizard
4. Set a root password

#### On Linux (Ubuntu/Debian):
```bash
# Install MySQL
sudo apt update
sudo apt install mysql-server

# Start MySQL service
sudo systemctl start mysql

# Secure installation
sudo mysql_secure_installation
```

### Option 2: Cloud MySQL (Recommended for Production)

#### Using PlanetScale (Free Tier Available):
1. Sign up at [planetscale.com](https://planetscale.com)
2. Create a new database
3. Get connection string
4. No migrations needed - PlanetScale handles schema branching

#### Using AWS RDS:
1. Go to AWS RDS Console
2. Create MySQL database
3. Configure security groups
4. Note down endpoint and credentials

#### Using Azure Database for MySQL:
1. Go to Azure Portal
2. Create "Azure Database for MySQL"
3. Configure firewall rules
4. Get connection string

## 🔧 Configuration Steps

### Step 1: Create Database

```sql
-- Login to MySQL
mysql -u root -p

-- Create database
CREATE DATABASE kiraanam_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (optional but recommended)
CREATE USER 'kiraanam_user'@'localhost' IDENTIFIED BY 'your_secure_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON kiraanam_db.* TO 'kiraanam_user'@'localhost';
FLUSH PRIVILEGES;

-- Exit MySQL
EXIT;
```

### Step 2: Update Environment Variables

Update your `.env` file (use `.env.example` as reference):

```env
# For Local MySQL:
DATABASE_URL="mysql://kiraanam_user:your_secure_password@localhost:3306/kiraanam_db"

# For PlanetScale:
DATABASE_URL="mysql://username:password@host.us-east-2.psdb.cloud/kiraanam_db?sslaccept=strict"

# For AWS RDS:
DATABASE_URL="mysql://admin:password@your-db.region.rds.amazonaws.com:3306/kiraanam_db"
```

### Step 3: Generate Prisma Client

```bash
# Install dependencies (if not already installed)
npm install

# Generate Prisma Client
npx prisma generate
```

### Step 4: Run Migrations

```bash
# Push schema to database (for new setup)
npx prisma db push

# OR create and run migrations (recommended for production)
npx prisma migrate dev --name init

# Seed the database (if you have seed data)
npx prisma db seed
```

### Step 5: Verify Connection

```bash
# Open Prisma Studio to view your database
npx prisma studio
```

This will open a web interface at `http://localhost:5555` where you can view and manage your data.

## 🎨 UI Theme Features

### Dashboard Page
- **Modern Stats Cards**: Revenue, Debt, Customers, Sales with gradient icons
- **Glass Effect Cards**: Semi-transparent cards with blur effect
- **Animated Elements**: Fade-in animations with staggered delays
- **Recent Sales**: Beautiful gradient cards with avatar initials
- **Quick Actions**: Interactive metric cards

### Inventory Page
- **Stock Indicators**: Color-coded top bars (red for low stock, green for adequate)
- **Stats Overview**: Total products, low stock alerts, inventory value
- **Product Cards**: Modern cards with category tags and hover effects
- **Real-time Search**: Glass-effect search bar

### Settings Page
- **Tabbed Interface**: Beautiful sidebar navigation
- **Form Sections**: Clean, spacious form layouts
- **Toggle Switches**: Modern switch components with gradients
- **Responsive Design**: Works perfectly on all screen sizes

## 📊 Database Schema Overview

### Key Tables and Relationships:

```
Customer
├── transactions (one-to-many)
├── payments (one-to-many)
└── debtHistory (one-to-many)

Product
└── transactionItems (one-to-many)

Transaction
├── customer (many-to-one)
├── items (one-to-many)
└── payments (one-to-many)

User (for authentication)
├── accounts (one-to-many)
└── sessions (one-to-many)
```

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env` file to version control
2. **Strong Passwords**: Use complex passwords for database users
3. **Firewall Rules**: Restrict database access to your application servers only
4. **SSL/TLS**: Use encrypted connections in production
5. **Regular Backups**: Set up automated database backups

## 🐛 Troubleshooting

### Connection Issues:
```bash
# Test MySQL connection
mysql -h localhost -u kiraanam_user -p

# Check if MySQL is running
# macOS/Linux:
sudo systemctl status mysql
# or
brew services list

# Windows: Check Services app
```

### Migration Errors:
```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name your_migration_name
```

### Prisma Client Issues:
```bash
# Regenerate Prisma Client
npx prisma generate

# Clear Prisma cache
rm -rf node_modules/.prisma
npm install
```

## 🚀 Running Your Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit: `http://localhost:3000`

## 📝 Additional Resources

- [Prisma MySQL Documentation](https://www.prisma.io/docs/concepts/database-connectors/mysql)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [PlanetScale Documentation](https://docs.planetscale.com/)
- [Next.js Documentation](https://nextjs.org/docs)

## 🎉 What's New in UI

### Color Palette:
- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Cyan (#06b6d4)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Danger**: Red (#ef4444)

### Features:
- ✨ Gradient backgrounds
- 🎨 Glass-morphism effects
- 📊 Animated statistics
- 💫 Smooth transitions
- 🎯 Interactive hover states
- 📱 Fully responsive design

## 💡 Tips

1. **Local Development**: Use local MySQL for development
2. **Production**: Use managed database services (PlanetScale, AWS RDS, Azure)
3. **Backups**: Always backup before running migrations
4. **Testing**: Test migrations in development before production
5. **Monitoring**: Set up database monitoring and alerts

---

**Need Help?** Check the [Prisma documentation](https://www.prisma.io/docs) or [MySQL documentation](https://dev.mysql.com/doc/)

Enjoy your beautiful new Kiraanam dashboard! 🎉
