# LinkedIn Clone - Installation Script for Windows PowerShell
# Run this script from the 'linked' folder

Write-Host "🚀 LinkedIn Clone - Automated Setup" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "  Please install Node.js from: https://nodejs.org" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Installing Backend Dependencies..." -ForegroundColor Yellow
Write-Host "=====================================" -ForegroundColor Yellow
Set-Location server
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Backend dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Backend installation failed!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Installing Frontend Dependencies..." -ForegroundColor Yellow
Write-Host "======================================" -ForegroundColor Yellow
Set-Location ../client
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Frontend dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Frontend installation failed!" -ForegroundColor Red
    exit 1
}

Set-Location ..

Write-Host ""
Write-Host "✅ Installation Complete!" -ForegroundColor Green
Write-Host "=========================" -ForegroundColor Green
Write-Host ""
Write-Host "⚠️  IMPORTANT: Before running the app, you need to:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Edit server/.env file with your credentials:" -ForegroundColor Cyan
Write-Host "   - MONGODB_URI (from MongoDB Atlas)" -ForegroundColor White
Write-Host "   - JWT_SECRET (any random string)" -ForegroundColor White
Write-Host "   - CLOUDINARY credentials (from Cloudinary)" -ForegroundColor White
Write-Host ""
Write-Host "2. To start the backend:" -ForegroundColor Cyan
Write-Host "   cd server" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "3. To start the frontend (in a new terminal):" -ForegroundColor Cyan
Write-Host "   cd client" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "📚 Need help? Check QUICKSTART.md for detailed instructions!" -ForegroundColor Yellow
Write-Host ""
Write-Host "🎉 Happy coding!" -ForegroundColor Green
