# UniVault Fusion 🎓

<img src="public/brand.png" width="52" height="52" alt="">

[Project overview](https://amanrahangdale.vercel.app/univault-fusion/) · [Portfolio entry](https://amanrahangdale.vercel.app/univault-fusion/)

> UniVault Fusion is the Supabase version of the student records and portfolio app. The [public deployment](https://univault-fusion.vercel.app/) shows a read-only project overview until the Supabase URL and public key are configured. Authentication and dashboards require the backend setup described below.

**The Ultimate Professional Student Vault Application**

A modern, scalable, and beautifully designed application for managing student academic achievements, records, and portfolios. Built with the best features from both Binary Brothers and HackBlits versions.

---

## 🌟 Key Features

### For Students
- 📚 **Academic Records**: Manage grades, attendance, and course information
- 🏆 **Achievements & Badges**: Track accomplishments and earn recognition
- 📋 **Portfolio Building**: Showcase projects and work experience
- 📊 **Performance Analytics**: Visual dashboards and progress tracking
- 💼 **Resume Builder**: Create and manage professional resumes
- 🎯 **Leaderboards**: Compete and celebrate with peers

### For Faculty
- 👥 **Student Management**: Monitor student progress and records
- 📝 **Grades & Marks**: Upload and manage course assessments
- 📍 **Attendance Tracking**: Record and monitor attendance
- 🎓 **Verification**: Authenticate student achievements
- 💰 **Fee Management**: Track payment information
- 📧 **Student Communication**: Send notifications and updates

### For Administrators
- 🛠️ **System Management**: Full control over user roles and permissions
- 👨‍💼 **User Management**: Create and manage admin, faculty, and student accounts
- 🏛️ **Institution Structure**: Configure departments and courses
- 💵 **Financial Management**: Handle fees and payments
- 📊 **Reports & Analytics**: System-wide insights and statistics
- 🔐 **Security Management**: Control access and permissions

### Technical Highlights
- ✅ **Cross-Platform**: Windows, macOS, Linux
- ✅ **Multi-User Support**: Role-based authentication (Admin, Faculty, Student)
- ✅ **Responsive Design**: Beautiful UI on all devices
- ✅ **Production-Ready**: Built with TypeScript and modern best practices
- ✅ **Scalable**: Supabase backend for unlimited users
- ✅ **Dark Theme**: Professional monochrome design
- ✅ **Fast**: Optimized performance and lazy loading
- ✅ **Secure**: End-to-end authentication and data encryption

---

## 📋 System Requirements

### Minimum Requirements
- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher
- **OS**: Windows 10+, macOS 11+, Ubuntu 20.04+
- **RAM**: 2GB minimum
- **Disk Space**: 500MB

### Recommended Requirements
- **Node.js**: 20.0.0 or higher
- **npm**: 10.0.0 or higher
- **RAM**: 4GB or more
- **SSD**: For faster operations

---

## 🚀 Quick Start Guide

### 1. Prerequisites

**Windows Users:**
```bash
# Install Node.js from https://nodejs.org/
# Verify installation
node --version
npm --version
```

**macOS Users:**
```bash
# Using Homebrew
brew install node

# Or download from https://nodejs.org/
```

**Linux Users (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

### 2. Clone or Download the Project

```bash
# If using Git
git clone https://github.com/yourusername/univault-fusion.git
cd univault-fusion

# Or extract the ZIP file and navigate to the folder
```

### 3. Install Dependencies

```bash
# Install all required packages
npm install

# This may take 2-5 minutes depending on your internet speed
```

### 4. Configure Supabase

#### Create a Supabase Project:
1. Visit [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Go to **Settings** → **API** to find your credentials

#### Set Up Environment Variables:
```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local with your Supabase credentials
# Windows: Use Notepad or Visual Studio Code
# Mac/Linux: Use nano, vim, or VS Code
```

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Initialize the Database

The application uses Supabase PostgreSQL. You can:

**Option A: Use Provided SQL Scripts**
```bash
# Navigate to the SQL folder
cd database/

# Copy all SQL files from database/migrations/
# Paste them in your Supabase SQL Editor
```

**Option B: Manual Setup**
- Go to Supabase Dashboard → SQL Editor
- Create the required tables (see database schema below)

### 6. Start Development Server

```bash
# Start the application
npm run dev

# The app will open automatically at http://localhost:5173
# (Port may vary if 5173 is in use)
```

### 7. Build for Production

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

---

## 🗄️ Database Schema

### Core Tables

**users**
- Stores user credentials and profile information
- Roles: admin, faculty, student

**students**
- Student-specific information
- Links to academic records

**faculty**
- Faculty-specific information
- Course assignments

**academic_records**
- Grades, GPA, course information

**achievements**
- Student accomplishments and certifications

**attendance**
- Attendance tracking by date and course

**portfolios**
- Student project showcase

---

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t univault-fusion:latest .
```

### Run Container
```bash
docker run -d \
  -p 5173:5173 \
  -e VITE_SUPABASE_URL=your_url \
  -e VITE_SUPABASE_ANON_KEY=your_key \
  --name univault \
  univault-fusion:latest
```

### Using Docker Compose
```yaml
version: '3.8'
services:
  univault:
    build: .
    ports:
      - "5173:5173"
    environment:
      - VITE_SUPABASE_URL=${SUPABASE_URL}
      - VITE_SUPABASE_ANON_KEY=${SUPABASE_KEY}
    volumes:
      - ./src:/app/src
```

```bash
docker-compose up
```

---

## 📦 Deployment Guide

### Vercel (Recommended for Frontend)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy with one click

### Netlify
```bash
# Build the project
npm run build

# Drag and drop the 'dist' folder to Netlify
# Or connect via Git for automatic deployments
```

### Traditional Server (VPS/Dedicated)
```bash
# SSH into your server
ssh user@your-server.com

# Clone the repository
git clone your-repo-url
cd univault-fusion

# Install dependencies
npm install

# Build for production
npm run build

# Install a process manager (PM2)
npm install -g pm2

# Start the application
pm2 start npm --name "univault" -- run preview

# Save PM2 config
pm2 save

# Start PM2 on boot
pm2 startup
```

---

## 🔐 Security Considerations

### Environment Variables
- Never commit `.env.local` to version control
- Use `.env.example` as template
- Rotate Supabase keys regularly

### Database Security
- Enable Row Level Security (RLS) in Supabase
- Set up appropriate access policies
- Regular backups of database

### API Security
- Use HTTPS in production
- Enable CORS restrictions
- Implement rate limiting

---

## 🎨 Customization

### Change Color Scheme
Edit `src/index.css` to customize colors:
```css
:root {
  --primary: 0 0% 98%;  /* Change primary color */
  --secondary: 0 0% 12%;  /* Change secondary color */
  /* ... other colors ... */
}
```

### Modify Fonts
Edit `tailwind.config.ts`:
```typescript
fontFamily: {
  heading: ['"Your-Heading-Font"', 'system-ui', 'sans-serif'],
  body: ['"Your-Body-Font"', 'system-ui', 'sans-serif'],
}
```

### Add New Pages
```bash
# Create a new page in src/pages/
touch src/pages/NewPage.tsx

# Add route in src/App.tsx
```

---

## 📊 Project Structure

```
univault-fusion/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/               # Page components
│   │   ├── admin/          # Admin pages
│   │   ├── faculty/        # Faculty pages
│   │   └── student/        # Student pages
│   ├── contexts/            # React contexts (Auth, etc.)
│   ├── lib/                # Utility functions
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── database/
│   └── migrations/         # SQL migration files
├── public/                 # Static assets
├── .env.example            # Environment template
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies
└── README.md               # This file
```

---

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm run test

# Watch mode (rerun on file changes)
npm run test:watch
```

### Linting
```bash
# Check for code issues
npm run lint

# Fix issues automatically
npm run lint --fix
```

### Type Checking
```bash
# Check TypeScript types
npm run type-check
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5173

# macOS/Linux
lsof -i :5173

# Kill the process and restart npm run dev
```

### Node Modules Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear build artifacts
rm -rf dist

# Rebuild
npm run build
```

### Supabase Connection Issues
1. Verify `.env.local` credentials
2. Check internet connection
3. Ensure Supabase project is active
4. Check network CORS settings

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🆘 Support

- 📧 Email: support@univault.com
- 💬 Discord: [Join our community](#)
- 🐛 Issues: [GitHub Issues](#)
- 📖 Wiki: [Documentation Wiki](#)

---

## 🎉 Acknowledgments

- Binary Brothers - For the beautiful color scheme and design
- HackBlits - For the robust backend architecture
- The open-source community

---

## 🔄 Version History

### v1.0.0 (Current)
- ✅ Combined Binary Brothers design with HackBlits backend
- ✅ Multi-user role-based authentication
- ✅ Cross-platform support
- ✅ Production-ready

### v0.2.0
- Added faculty features
- Improved attendance tracking

### v0.1.0
- Initial student features

---

**Built with ❤️ for educators and students worldwide**


## Rights

This repository is available for portfolio review. See [NOTICE](NOTICE) for attribution and rights.
