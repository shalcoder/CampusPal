# Campus Pal - Setup Script
# One-command startup for the entire system

Write-Host "🚀 Campus Pal Setup" -ForegroundColor Cyan
Write-Host "===================" -ForegroundColor Cyan
Write-Host ""

# Check Docker
Write-Host "Checking Docker..." -ForegroundColor Yellow
$dockerVersion = docker --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Docker is not installed or not running" -ForegroundColor Red
    Write-Host "Please install Docker Desktop: https://www.docker.com/products/docker-desktop" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Docker detected: $dockerVersion" -ForegroundColor Green

# Check Docker Compose
$composeVersion = docker-compose --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Docker Compose is not installed" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Docker Compose detected: $composeVersion" -ForegroundColor Green
Write-Host ""

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env created" -ForegroundColor Green
} else {
    Write-Host "✅ .env already exists" -ForegroundColor Green
}
Write-Host ""

# Pull images
Write-Host "Pulling Docker images (this may take a while)..." -ForegroundColor Yellow
docker-compose pull

# Build services
Write-Host ""
Write-Host "Building services..." -ForegroundColor Yellow
docker-compose build

# Start services
Write-Host ""
Write-Host "Starting Campus Pal..." -ForegroundColor Cyan
docker-compose up -d

# Wait for services to be healthy
Write-Host ""
Write-Host "Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Check health
Write-Host ""
Write-Host "Checking service health..." -ForegroundColor Yellow

$services = @{
    "Backend" = "http://localhost:8000/health"
    "Edge" = "http://localhost:8001/health"
    "Compute" = "http://localhost:8002/health"
}

foreach ($service in $services.GetEnumerator()) {
    try {
        $response = Invoke-WebRequest -Uri $service.Value -UseBasicParsing -TimeoutSec 5
        if ($response.StatusCode -eq 200) {
            Write-Host "✅ $($service.Key) is healthy" -ForegroundColor Green
        } else {
            Write-Host "⚠️  $($service.Key) responded with status $($response.StatusCode)" -ForegroundColor Yellow
        }
    } catch {
        Write-Host "❌ $($service.Key) is not responding yet" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "===================" -ForegroundColor Cyan
Write-Host "🎉 Campus Pal is running!" -ForegroundColor Green
Write-Host "===================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Access the application:" -ForegroundColor Cyan
Write-Host "  Frontend:    http://localhost:3000" -ForegroundColor White
Write-Host "  Backend API: http://localhost:8000/docs" -ForegroundColor White
Write-Host "  n8n:         http://localhost:5678" -ForegroundColor White
Write-Host ""
Write-Host "View logs:" -ForegroundColor Cyan
Write-Host "  docker-compose logs -f" -ForegroundColor White
Write-Host ""
Write-Host "Stop services:" -ForegroundColor Cyan
Write-Host "  docker-compose down" -ForegroundColor White
Write-Host ""
