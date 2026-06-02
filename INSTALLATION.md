# UniVault Fusion - Complete Installation Guide

This guide provides step-by-step instructions for installing and running UniVault Fusion on Windows, macOS, and Linux.

---

## 📋 Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v18.0.0 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **npm** (v9.0.0 or higher)
   - Usually comes with Node.js
   - Verify: `npm --version`

3. **Git** (optional but recommended)
   - Download from: https://git-scm.com/

4. **Supabase Account**
   - Sign up at: https://supabase.com/

---

## 🚀 Installation Steps

### Step 1: Download the Project

**Option A: Using Git**
```bash
git clone https://github.com/yourusername/univault-fusion.git
cd univault-fusion
```

**Option B: Download as ZIP**
1. Download the ZIP file from the repository
2. Extract it to your desired location
3. Open terminal/command prompt in that folder

### Step 2: Verify Prerequisites

Open terminal and check:
```bash
node --version    # Should show v18.0.0 or higher
npm --version     # Should show v9.0.0 or higher
```

### Step 3: Create Supabase Project

1. Go to https://supabase.com and sign up
2. Create a new project
3. Wait for the project to initialize (1-2 minutes)
4. Go to **Settings** → **API**
5. Copy your:
   - Project URL (under `Project URL`)
   - Anon Key (under `anon public`)

### Step 4: Configure Environment

```bash
# Copy the environment template
cp .env.example .env.local

# Edit .env.local with your favorite text editor
# Windows: Use Notepad or VS Code
# macOS/Linux: Use nano, vim, or VS Code
```

Fill in `.env.local`:
```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_APP_NAME="UniVault Fusion"
VITE_APP_VERSION="1.0.0"
VITE_APP_ENV=development
```

### Step 5: Set Up Database

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Open the file: `database/migrations/001_initial_schema.sql`
5. Copy all the SQL code
6. Paste it into the Supabase SQL Editor
7. Click **Run** button

The database schema will be created automatically!

### Step 6: Install Dependencies

```bash
# Install all required packages
npm install

# This may take 2-5 minutes depending on your internet speed
```

### Step 7: Start Development Server

```bash
# Run the development server
npm run dev

# The application will open automatically at http://localhost:5173
```

You should see:
- ✅ Vite server running
- ✅ Application opens in your default browser
- ✅ Login page is displayed

---

## 🧪 Testing the Installation

### 1. Create a Test Account

1. On the login page, click **Sign Up**
2. Fill in:
   - Email: `test@example.com`
   - Password: `TestPassword123`
   - Role: Select "Student"
3. Click **Sign Up**

### 2. Login

1. Use the credentials you just created
2. Click **Sign In**
3. You should see the Student Dashboard

### 3. Verify Features

- [ ] You can see the dashboard
- [ ] User email is displayed in the header
- [ ] "Logout" button works
- [ ] Navigation shows your role

---

## 🐳 Using Docker (Optional)

### Prerequisites
- Docker installed (https://www.docker.com/)

### Build and Run

```bash
# Build the Docker image
docker build -t univault-fusion:latest .

# Run the container
docker run -d \
  -p 5173:5173 \
  -e VITE_SUPABASE_URL=your_url \
  -e VITE_SUPABASE_ANON_KEY=your_key \
  --name univault \
  univault-fusion:latest

# View logs
docker logs univault

# Stop the container
docker stop univault

# Remove the container
docker rm univault
```

### Using Docker Compose

```bash
# Create .env file with your Supabase credentials
echo "VITE_SUPABASE_URL=your_url" > .env
echo "VITE_SUPABASE_ANON_KEY=your_key" >> .env

# Start the application
docker-compose up -d

# View logs
docker-compose logs -f univault

# Stop the application
docker-compose down
```

Access the application at: http://localhost:5173

---

## 📦 Building for Production

### Create Production Build

```bash
# Build the optimized production bundle
npm run build

# The build will be created in the 'dist' folder
```

### Preview Production Build Locally

```bash
npm run preview

# Open http://localhost:4173 in your browser
```

---

## 🚀 Deploy to Production

### Option 1: Vercel (Recommended)

1. Create a GitHub account and push your code
2. Go to https://vercel.com and sign up
3. Click "New Project"
4. Select your repository
5. Add environment variables (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)
6. Click "Deploy"

### Option 2: Netlify

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Option 3: Traditional Server

```bash
# On your server (SSH access required)
ssh user@yourserver.com
cd /var/www/univault

# Clone the repository
git clone your-repo-url .

# Install dependencies
npm install --production

# Build
npm run build

# Install PM2
npm install -g pm2

# Start with PM2
pm2 start "npm run preview" --name "univault"
pm2 save
pm2 startup
```

---

## 🐛 Troubleshooting

### Problem: "Cannot find module" error

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Problem: Port 5173 is already in use

**Solution:**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5173
kill -9 <PID>

# Or let Vite use a different port
npm run dev -- --port 3000
```

### Problem: Supabase connection error

**Solution:**
1. Verify `.env.local` file exists and is readable
2. Check environment variables are correct:
   ```bash
   cat .env.local  # macOS/Linux
   type .env.local # Windows
   ```
3. Ensure Supabase project is active
4. Check your internet connection
5. Try creating a new Supabase project

### Problem: Database schema didn't load

**Solution:**
1. Go to Supabase SQL Editor
2. Click "New Query"
3. Paste the content of `database/migrations/001_initial_schema.sql`
4. Click "Run"
5. Check for any error messages

### Problem: Can't login after setup

**Solution:**
1. Make sure you created an account (Sign Up tab)
2. Check email and password are correct
3. Try creating a new account
4. Check Supabase Auth settings:
   - Go to **Authentication** → **Providers**
   - Ensure Email provider is enabled

---

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Supabase Docs](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ✅ Installation Checklist

- [ ] Node.js v18+ installed
- [ ] npm v9+ installed
- [ ] Supabase project created
- [ ] `.env.local` file configured
- [ ] Database schema created in Supabase
- [ ] Dependencies installed (`npm install`)
- [ ] Development server running (`npm run dev`)
- [ ] Test account created
- [ ] Can login successfully
- [ ] Dashboard displays correctly

---

## 🆘 Need Help?

If you encounter issues:

1. **Check the logs**: Look at terminal output for error messages
2. **Review environment variables**: Ensure `.env.local` is correct
3. **Check internet connection**: Required for Supabase
4. **Clear cache**: Delete node_modules and reinstall
5. **Update Node.js**: Ensure you have the latest version

For more help:
- Open an issue on GitHub
- Check documentation in the README.md
- Visit Supabase documentation

---

**Congratulations! 🎉 You should now have UniVault Fusion running!**
