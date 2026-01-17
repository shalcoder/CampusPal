#!/bin/bash
# Campus Pal - Setup Script (Linux/Mac)
# One-command startup for the entire system

set -e

echo "🚀 Campus Pal Setup"
echo "==================="
echo ""

# Check Docker
echo "Checking Docker..."
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed"
    echo "Please install Docker: https://docs.docker.com/get-docker/"
    exit 1
fi
echo "✅ Docker detected: $(docker --version)"

# Check Docker Compose
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed"
    exit 1
fi
echo "✅ Docker Compose detected: $(docker-compose --version)"
echo ""

# Create .env if not exists
if [ ! -f .env ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env created"
else
    echo "✅ .env already exists"
fi
echo ""

# Pull images
echo "Pulling Docker images (this may take a while)..."
docker-compose pull

# Build services
echo ""
echo "Building services..."
docker-compose build

# Start services
echo ""
echo "Starting Campus Pal..."
docker-compose up -d

# Wait for services
echo ""
echo "Waiting for services to be ready..."
sleep 10

# Check health
echo ""
echo "Checking service health..."

check_service() {
    if curl -f -s "$1" > /dev/null; then
        echo "✅ $2 is healthy"
    else
        echo "❌ $2 is not responding yet"
    fi
}

check_service "http://localhost:8000/health" "Backend"
check_service "http://localhost:8001/health" "Edge"
check_service "http://localhost:8002/health" "Compute"

echo ""
echo "==================="
echo "🎉 Campus Pal is running!"
echo "==================="
echo ""
echo "Access the application:"
echo "  Frontend:    http://localhost:3000"
echo "  Backend API: http://localhost:8000/docs"
echo "  n8n:         http://localhost:5678"
echo ""
echo "View logs:"
echo "  docker-compose logs -f"
echo ""
echo "Stop services:"
echo "  docker-compose down"
echo ""
