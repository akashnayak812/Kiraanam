# Kiraanam - Multi-Tenant Rice Store Management System

## 🎯 Overview

Kiraanam is a beautiful, modern web application for managing rice store operations with complete multi-tenant support. Each user gets their own isolated dashboard with their own customers, products, transactions, and payments.

## ✨ Key Features

### 🔐 Multi-Tenant Architecture
- **Complete Data Isolation**: Each user only sees and manages their own data
- **User-Specific Dashboards**: Fresh, empty dashboard for new users
- **Secure Sessions**: JWT-based authentication with NextAuth.js
- **Role-Based Access**: Admin and User roles supported

### 📊 Core Features
- **Customer Management**: Add, edit, and track customer information
- **Inventory Management**: Manage products with stock levels and reorder alerts
- **Point of Sale (POS)**: Create sales transactions with real-time inventory updates
- **Payment Tracking**: Record and track customer payments
- **Debt Management**: Automatic debt calculation and payment history
- **Reports & Analytics**: View sales trends and business metrics

### 🎨 Modern UI Design
- **Beautiful Light Theme**: Glass-morphism effects with gradient colors
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Smooth Animations**: Framer Motion for delightful interactions
- **Indian Locale Support**: Currency formatted as ₹ (Rupees)

## 🛠️ Technology Stack

### Frontend
- **Next.js 16.1.1**: React framework with App Router and Turbopack
- **Tailwind CSS 4**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Framer Motion**: Animation library
- **Lucide Icons**: Beautiful icon set

### Backend
- **MySQL 8.0+**: Relational database
- **Prisma 6.19.2**: Type-safe ORM
- **NextAuth.js**: Authentication solution
- **Firebase Auth**: Social login (Google, Facebook)

### Authentication
- **JWT Sessions**: Secure session management
- **Password Hashing**: bcryptjs for secure password storage
- **Social Login**: Optional Firebase integration

## 📁 Project Structure

```
kiraanam/
├── prisma/
│   ├── schema.prisma          # Database schema with multi-tenant support
│   ├── seed.ts                # Database seeding script
│   └── migrations/            # Database migration files
├── src/
│   ├── app/
│   │   ├── actions/           # Server actions with userId filtering
│   │   │   ├── customer.ts    # Customer CRUD operations
│   │   │   ├── inventory.ts   # Product management
│   │   │   ├── transaction.ts # Sales transactions
│   │   │   └── payment.ts     # Payment processing
│   │   ├── api/
│   │   │   └── auth/          # NextAuth API routes
│   │   ├── dashboard/         # Protected dashboard pages
│   │   │   ├── page.tsx       # Main dashboard
│   │   │   ├── customers/     # Customer management
│   │   │   ├── inventory/     # Product management
│   │   │   ├── transactions/  # Sales transactions
│   │   │   ├── payments/      # Payment tracking
│   │   │   ├── reports/       # Analytics
│   │   │   └── settings/      # User settings
│   │   └── login/             # Login page
│   ├── components/            # React components
│   │   ├── ui/                # Reusable UI components
│   │   └── [feature]/         # Feature-specific components
│   └── lib/
│       ├── prisma.ts          # Prisma client
│       ├── session.ts         # Session management
│       └── firebase.ts        # Firebase configuration
├── scripts/
│   └── create-test-users.ts   # Script to create test users
└── .env                        # Environment variables
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MySQL 8.0+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Kiraanam
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL Database**
   ```bash
   # Create database
   mysql -u root -p
   CREATE DATABASE kiraanam_db;
   
   # Create user
   CREATE USER 'kiraanam_user'@'localhost' IDENTIFIED WITH caching_sha2_password BY 'Kiraanam@2026';
   GRANT ALL PRIVILEGES ON kiraanam_db.* TO 'kiraanam_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

4. **Configure Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="mysql://kiraanam_user:Kiraanam@2026@localhost:3306/kiraanam_db?ssl-mode=DISABLED"
   
   # NextAuth
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   
   # Firebase (Optional - for social login)
   NEXT_PUBLIC_FIREBASE_API_KEY=""
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=""
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=""
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=""
   NEXT_PUBLIC_FIREBASE_APP_ID=""
   ```

5. **Run Database Migrations**
   ```bash
   npx prisma db push
   ```

6. **Create Test Users**
   ```bash
   npx tsx scripts/create-test-users.ts
   ```

7. **Start Development Server**
   ```bash
   npm run dev
   ```

8. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 👥 Test Accounts

After running the test user creation script, you'll have:

### Admin User
- **Username**: `admin`
- **Password**: `admin123`
- **Features**: Has sample customer and product data

### Test User
- **Username**: `testuser`
- **Password**: `test123`
- **Features**: Fresh empty dashboard (demonstrates multi-tenant isolation)

## 🔒 Multi-Tenant Implementation

### How It Works

1. **User Authentication**
   - Users log in with username/password or social login
   - Session contains userId stored in JWT token

2. **Data Isolation**
   - All database queries filter by `userId`
   - Customer, Product, and Transaction models have `userId` foreign key
   - Cascading deletes ensure data cleanup

3. **Server Actions**
   - Every action calls `verifySession()` to get current userId
   - All CRUD operations include userId in where clauses
   - Example:
     ```typescript
     const { userId } = await verifySession();
     const customers = await prisma.customer.findMany({
         where: { userId }
     });
     ```

4. **Security Features**
   - Middleware protects dashboard routes
   - Session verification on every server action
   - Indexed userId columns for performance

### Database Schema Highlights

```prisma
model User {
  id        String     @id @default(cuid())
  username  String     @unique
  email     String?    @unique
  password  String
  role      Role       @default(USER)
  customers Customer[]
  products  Product[]
  transactions Transaction[]
}

model Customer {
  id          String   @id @default(cuid())
  name        String
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
}
```

## 📊 Features in Detail

### Dashboard
- **Real-time Stats**: Revenue, debt, customers, sales
- **Recent Transactions**: Last 5 sales with customer info
- **Visual Analytics**: Gradient cards with icons
- **User-Specific Data**: All stats calculated per user

### Customer Management
- Add/Edit/Delete customers
- Track contact information
- Monitor outstanding debt
- View payment history

### Inventory Management
- Product catalog with categories
- Stock level tracking
- Reorder alerts
- Supplier information

### Point of Sale (POS)
- Add items to cart
- Select customer
- Process payments
- Automatic stock reduction
- Debt calculation

### Payment Tracking
- Record customer payments
- Multiple payment methods
- Automatic debt reduction
- Payment history

### Reports & Analytics
- Total revenue
- Customer count
- Product count
- Sales trends (last 30 days)

## 🎨 Theme Customization

The application uses a modern light theme with glass-morphism effects. Key design elements:

- **Colors**: Indigo, purple, cyan gradients
- **Glass Effects**: Backdrop blur with transparency
- **Animations**: Smooth transitions and hover effects
- **Typography**: Clean, modern fonts

Custom CSS classes available in `globals.css`:
- `.glass-effect`: Glass-morphism panel
- `.gradient-text`: Gradient text effect
- `.card-hover`: Smooth hover animation
- `.fade-in-up`: Entry animation

## 🔧 Configuration

### Database Configuration
The app uses MySQL with specific settings for compatibility:
- `ssl-mode=DISABLED`: For local development
- `caching_sha2_password`: MySQL authentication plugin

### Session Configuration
- **Strategy**: JWT
- **Max Age**: 30 days
- **Secure**: Enabled in production

## 📝 API Routes

### Authentication
- `POST /api/auth/signin`: Sign in user
- `POST /api/auth/signout`: Sign out user
- `GET /api/auth/session`: Get current session

## 🚀 Deployment

### Production Checklist

1. **Environment Variables**
   - Set `NEXTAUTH_SECRET` to a secure random string
   - Update `NEXTAUTH_URL` to your domain
   - Configure Firebase for production

2. **Database**
   - Use connection pooling
   - Enable SSL for production
   - Set up backups

3. **Build**
   ```bash
   npm run build
   npm start
   ```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
lsof -ti:3000 | xargs kill -9
```

### MySQL Authentication Error
Ensure user is created with `caching_sha2_password`:
```sql
CREATE USER 'kiraanam_user'@'localhost' IDENTIFIED WITH caching_sha2_password BY 'password';
```

### Prisma Connection Issues
Add `?ssl-mode=DISABLED` to DATABASE_URL for local development.

## 📄 License

This project is private and proprietary.

## 👨‍💻 Developer

Developed with ❤️ using Next.js, MySQL, and modern web technologies.

## 🎯 Future Enhancements

- [ ] Export reports to PDF/Excel
- [ ] SMS notifications for payments
- [ ] Inventory alerts via email
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics with charts
- [ ] Barcode scanning
- [ ] Invoice generation

---

**Need Help?** Create an issue or contact support.

**Version**: 1.0.0  
**Last Updated**: January 2026
