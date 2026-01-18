# 🛍️ Kiraanam - Modern Store Management System

A beautiful, feature-rich store management system built with Next.js 16, TypeScript, Prisma, and MySQL. Manage customers, inventory, transactions, and payments with an intuitive, modern interface.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.19-2D3748?style=for-the-badge&logo=prisma)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql)

## ✨ Features

### 📊 Dashboard
- **Real-time Statistics**: Track revenue, debt, customers, and sales
- **Visual Analytics**: Beautiful charts and graphs
- **Recent Activity**: Monitor recent sales and transactions
- **Quick Actions**: Fast access to common tasks

### 👥 Customer Management
- Customer profiles with contact details
- Credit limit management
- Debt tracking and history
- Purchase history

### 📦 Inventory Management
- Product catalog with categories
- Stock level monitoring
- Low stock alerts
- Automated reorder notifications
- Real-time inventory value tracking

### 💰 Transaction & Payment Processing
- Point of Sale (POS) interface
- Multiple payment methods (Cash, Card, UPI)
- Partial payment support
- Transaction history
- Receipt generation

### 📈 Reports & Analytics
- Sales reports
- Revenue trends
- Debt analysis
- Inventory insights

### 🎨 Modern UI/UX
- **Beautiful Design**: Glass-morphism effects with gradient accents
- **Responsive**: Works perfectly on desktop, tablet, and mobile
- **Interactive**: Smooth animations and transitions
- **Accessible**: WCAG compliant design
- **Dark/Light Mode**: (Light mode currently active)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- MySQL 8.0+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Kiraanam
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL Database**
   
   See [MYSQL_SETUP_GUIDE.md](./MYSQL_SETUP_GUIDE.md) for detailed instructions.
   
   Quick setup:
   ```bash
   # Create database
   mysql -u root -p
   CREATE DATABASE kiraanam_db;
   ```

4. **Configure environment variables**
   ```bash
   # Copy example env file
   cp .env.example .env
   
   # Edit .env and add your database URL
   DATABASE_URL="mysql://user:password@localhost:3306/kiraanam_db"
   ```

5. **Run database migrations**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
Kiraanam/
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.ts            # Database seeding
│   └── migrations/        # Database migrations
├── src/
│   ├── app/
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── actions/       # Server actions
│   │   └── api/          # API routes
│   ├── components/        # React components
│   │   ├── ui/           # UI components
│   │   ├── inventory/    # Inventory components
│   │   └── settings/     # Settings components
│   └── lib/              # Utility functions
├── public/               # Static assets
└── .env                 # Environment variables
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [MySQL](https://www.mysql.com/) with [Prisma ORM](https://www.prisma.io/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: Custom components with [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide Icons](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics**: [Three.js](https://threejs.org/) with React Three Fiber

## 🎨 UI Theme

The application features a modern, light theme with:
- **Glass-morphism effects**: Semi-transparent elements with backdrop blur
- **Gradient accents**: Indigo, purple, and cyan color scheme
- **Smooth animations**: Fade-in, slide, and hover effects
- **Interactive elements**: Responsive buttons and cards
- **Custom scrollbar**: Styled scrollbar matching the theme

## 📊 Database Schema

### Main Tables:
- **Customer**: Customer information and credit management
- **Product**: Inventory items and stock levels
- **Transaction**: Sales and purchase records
- **TransactionItem**: Line items in transactions
- **Payment**: Payment records and methods
- **DebtHistory**: Customer debt tracking
- **User**: User authentication
- **Account/Session**: NextAuth.js tables

For detailed schema, see [prisma/schema.prisma](./prisma/schema.prisma)

## 🔒 Authentication

The application uses NextAuth.js for authentication with support for:
- Email/Password authentication
- Google OAuth (configurable)
- Facebook OAuth (configurable)
- Session management
- Role-based access control

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma Studio (database GUI)
npx prisma migrate   # Run database migrations
```

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Other Platforms
- [Railway](https://railway.app/)
- [Render](https://render.com/)
- [AWS](https://aws.amazon.com/)
- [Azure](https://azure.microsoft.com/)

Don't forget to:
- Set up a production MySQL database
- Configure all environment variables
- Run database migrations

## 📚 Documentation

- [MySQL Setup Guide](./MYSQL_SETUP_GUIDE.md) - Detailed MySQL configuration
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Prisma](https://www.prisma.io/) for the excellent ORM
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) for accessible components

---

Made with ❤️ by Your Team

For questions or support, please open an issue on GitHub.

