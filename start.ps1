# LinkedIn Clone - Development Starter Script
# This script helps you start both frontend and backend easily

Write-Host ""
Write-Host "🚀 LinkedIn Clone - Development Mode" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env files exist
if (-not (Test-Path "server\.env")) {
    Write-Host "⚠️  Warning: server\.env file not found!" -ForegroundColor Yellow
    Write-Host "   Please copy server\.env.example to server\.env and configure it." -ForegroundColor Yellow
    Write-Host ""
}

if (-not (Test-Path "client\.env")) {
    Write-Host "⚠️  Warning: client\.env file not found!" -ForegroundColor Yellow
    Write-Host "   Please copy client\.env.example to client\.env" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host "📋 To start the application:" -ForegroundColor Green
Write-Host ""
Write-Host "1️⃣  Start Backend (in this terminal):" -ForegroundColor Cyan
Write-Host "   cd server" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "2️⃣  Start Frontend (in a NEW terminal):" -ForegroundColor Cyan
Write-Host "   cd client" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "3️⃣  Access the app:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor White
Write-Host "   API:      http://localhost:5000/api/health" -ForegroundColor White
Write-Host ""
Write-Host "💡 Tip: Keep both terminals open while developing!" -ForegroundColor Yellow
Write-Host ""
Write-Host "📚 Need help? Check QUICKSTART.md for detailed instructions!" -ForegroundColor Magenta
Write-Host ""

# Ask if user wants to start backend now
$response = Read-Host "Start backend server now? (y/n)"
if ($response -eq 'y' -or $response -eq 'Y') {
    Write-Host ""
    Write-Host "🚀 Starting backend server..." -ForegroundColor Green
    Write-Host ""
    Set-Location server
    npm run dev
}
