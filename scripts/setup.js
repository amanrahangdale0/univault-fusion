#!/usr/bin/env node

/**
 * UniVault Fusion - Setup Script
 * This script handles initial setup for all platforms
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  log('\n' + '='.repeat(50), 'cyan');
  log(title, 'cyan');
  log('='.repeat(50) + '\n', 'cyan');
}

function checkNodeVersion() {
  logSection('Checking Node.js Version');
  
  try {
    const nodeVersion = execSync('node --version').toString().trim();
    log(`✓ Node.js version: ${nodeVersion}`, 'green');
    
    // Extract major version
    const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
    if (majorVersion < 18) {
      log('✗ Node.js 18.0.0 or higher is required!', 'red');
      process.exit(1);
    }
  } catch (error) {
    log('✗ Node.js is not installed!', 'red');
    log('Please install Node.js from https://nodejs.org/', 'yellow');
    process.exit(1);
  }
}

function checkEnvFile() {
  logSection('Checking Environment Configuration');
  
  const envPath = path.join(__dirname, '..', '.env.local');
  const envExamplePath = path.join(__dirname, '..', '.env.example');
  
  if (!fs.existsSync(envPath)) {
    if (fs.existsSync(envExamplePath)) {
      log('Creating .env.local from template...', 'yellow');
      fs.copyFileSync(envExamplePath, envPath);
      log('✓ .env.local created', 'green');
      log('\n⚠️  IMPORTANT: Edit .env.local with your Supabase credentials!', 'yellow');
      log('   1. Open .env.local in your editor', 'yellow');
      log('   2. Replace placeholder values with your Supabase details', 'yellow');
      log('   3. Save the file', 'yellow');
    } else {
      log('✗ .env.example not found!', 'red');
      process.exit(1);
    }
  } else {
    log('✓ .env.local already exists', 'green');
  }
}

function installDependencies() {
  logSection('Installing Dependencies');
  
  try {
    log('Installing npm packages...', 'blue');
    execSync('npm install', { stdio: 'inherit' });
    log('✓ Dependencies installed successfully', 'green');
  } catch (error) {
    log('✗ Failed to install dependencies!', 'red');
    log('Please run: npm install', 'yellow');
    process.exit(1);
  }
}

function checkOptionalDependencies() {
  logSection('Checking Optional Tools');
  
  // Check for Git
  try {
    execSync('git --version', { stdio: 'pipe' });
    log('✓ Git is installed', 'green');
  } catch {
    log('⚠️  Git not found (optional)', 'yellow');
  }
  
  // Check for Docker
  try {
    execSync('docker --version', { stdio: 'pipe' });
    log('✓ Docker is installed', 'green');
  } catch {
    log('⚠️  Docker not found (optional)', 'yellow');
    log('   For Docker support, visit: https://www.docker.com/', 'yellow');
  }
}

function createDirectories() {
  logSection('Creating Required Directories');
  
  const dirs = [
    'src/components/ui',
    'src/pages/admin',
    'src/pages/faculty',
    'src/pages/student',
    'src/contexts',
    'src/lib',
    'src/types',
    'public',
    'database/migrations',
  ];
  
  const baseDir = path.join(__dirname, '..');
  
  dirs.forEach(dir => {
    const fullPath = path.join(baseDir, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });
  
  log('✓ All required directories created', 'green');
}

function displayNextSteps() {
  logSection('Setup Complete! 🎉');
  
  log('\nNext Steps:', 'cyan');
  log('1. Edit .env.local with your Supabase credentials', 'blue');
  log('2. Run: npm run dev', 'blue');
  log('3. Open your browser to http://localhost:5173', 'blue');
  
  log('\nUseful Commands:', 'cyan');
  log('  npm run dev        - Start development server', 'blue');
  log('  npm run build      - Create production build', 'blue');
  log('  npm run lint       - Check code quality', 'blue');
  log('  npm run test       - Run tests', 'blue');
  
  log('\nDocumentation:', 'cyan');
  log('  Read README.md for detailed setup instructions', 'blue');
  log('  Visit https://supabase.com/docs for Supabase help', 'blue');
  
  log('\nNeed Help?', 'cyan');
  log('  GitHub Issues: [GitHub repository link]', 'blue');
  log('  Email: support@univault.com', 'blue');
  
  log('\n' + '='.repeat(50) + '\n', 'cyan');
}

// Run setup
async function runSetup() {
  log('\nUniVault Fusion - Setup Script', 'cyan');
  log('Version 1.0.0', 'blue');
  
  checkNodeVersion();
  checkEnvFile();
  createDirectories();
  installDependencies();
  checkOptionalDependencies();
  displayNextSteps();
}

runSetup().catch(error => {
  log(`\n✗ Setup failed: ${error.message}`, 'red');
  process.exit(1);
});
