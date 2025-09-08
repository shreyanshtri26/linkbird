# LinkBird - Modern Marketing Dashboard

[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-000000?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A comprehensive, production-ready marketing dashboard built with Next.js 15, featuring advanced data visualization, campaign management, and lead tracking capabilities.

## 🚀 Features

### 🔐 Authentication & Security
- Secure authentication with NextAuth.js
- Support for Email/Password and Google OAuth
- Protected routes with middleware
- Session management

### 📊 Dashboard & Analytics
- Responsive design with Tailwind CSS
- Real-time data visualization
- Interactive charts and metrics
- Dark/light mode support

### 📈 Campaign Management
- Create, view, and manage marketing campaigns
- Track campaign performance metrics
- Filter and search functionality
- Bulk actions and status updates

### 👥 Lead Management
- Infinite scrolling leads table
- Advanced search and filtering
- Detailed lead profiles
- Lead scoring and categorization

### ⚙️ Admin & Settings
- User management
- Role-based access control
- System configuration
- Audit logs

## 🛠 Tech Stack

- **Frontend**: 
  - Next.js 15 (App Router)
  - React 19
  - TypeScript
  - Tailwind CSS
  - shadcn/ui
  - Framer Motion

- **Backend**:
  - Next.js API Routes
  - NextAuth.js
  - Drizzle ORM
  - PostgreSQL

- **State Management**:
  - TanStack Query (React Query)
  - Zustand

- **Development Tools**:
  - ESLint
  - Prettier
  - TypeScript
  - Husky

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+ or yarn
- PostgreSQL 14+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shreyanshtri26/linkbird.git
   cd linkbird
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Set up environment variables**
   Copy the example environment file and update the values:
   ```bash
   cp .env.example .env.local
   ```

   Update the `.env.local` file with your configuration:
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/linkbird"
   
   # Authentication
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
   
   # Google OAuth
   AUTH_GOOGLE_ID=your-google-client-id
   AUTH_GOOGLE_SECRET=your-google-client-secret
   
   # Optional: Set to 'true' in production
   NODE_ENV=development
   ```

4. **Set up the database**
   ```bash
   # Apply database migrations
   npm run db:push
   
   # Seed the database with sample data (optional)
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🏗 Project Structure

```
.
├── app/                    # App Router
│   ├── (dashboard)/       # Protected routes
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
│
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   └── dashboard/        # Dashboard specific components
│
├── lib/                   # Utility functions
│   ├── db/               # Database configuration
│   └── utils/            # Helper functions
│
├── public/               # Static files
├── styles/               # Global styles
└── types/                # TypeScript type definitions
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [NextAuth.js](https://next-auth.js.org/)
