# 🚀 Campus Pal - Quick Start Guide

## Prerequisites

- **Docker Desktop** installed and running
- **8GB RAM** minimum (16GB recommended)
- **10GB disk space** for images

## Setup (5 minutes)

### Windows

```powershell
# Navigate to project
cd e:\campus_pal

# Run setup script
.\setup.ps1
```

### Linux/Mac

```bash
# Navigate to project
cd /path/to/campus_pal

# Make script executable
chmod +x setup.sh

# Run setup
./setup.sh
```

## Manual Setup

If the setup script doesn't work:

```bash
# 1. Create environment file
cp .env.example .env

# 2. Start all services
docker-compose up -d

# 3. Wait 30 seconds for services to initialize

# 4. Check logs
docker-compose logs -f
```

## Verify Installation

### Check Service Health

```bash
# Backend
curl http://localhost:8000/health

# Edge Layer
curl http://localhost:8001/health

# Compute Layer (ROCm Validation)
curl http://localhost:8002/health
```

### Access Applications

- **Frontend**: http://localhost:3000
- **Backend API Docs**: http://localhost:8000/docs
- **n8n Workflows**: http://localhost:5678 (login: admin/change_me)

## First Recommendation

### Via Frontend

1. Open http://localhost:3000
2. Click on a category (Food, Events, etc.)
3. View your AI recommendation with explanation

### Via API

```bash
curl -X POST http://localhost:8000/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "demo_user",
    "category": "food",
    "constraints": {
      "max_budget": 20,
      "max_time_minutes": 30,
      "max_distance_km": 5,
      "min_rating": 4.0
    }
  }'
```

## Common Issues

### "Connection refused" errors

**Solution**: Services are still starting. Wait 30-60 seconds and try again.

### Frontend shows "Backend not available"

**Solution**: 
```bash
# Check backend status
docker-compose ps backend

# View backend logs
docker-compose logs backend
```

### Database connection errors

**Solution**:
```bash
# Restart postgres
docker-compose restart postgres

# Wait 10 seconds
sleep 10

# Restart backend
docker-compose restart backend
```

## Stop Services

```bash
docker-compose down
```

## Clean Restart

```bash
# Stop and remove all data
docker-compose down -v

# Start fresh
docker-compose up -d
```

## Next Steps

1. **Explore the API**: http://localhost:8000/docs
2. **View Agent Traces**: Check the `explanation.agent_trace` in API responses
3. **Customize Constraints**: Modify the decision request constraints
4. **Set up n8n Workflows**: Import workflows from `n8n/workflows/`
5. **Read the Architecture**: See `README.md` for detailed architecture

## Development Mode

### Frontend Only (Hot Reload)

```bash
cd frontend
npm install
npm run dev
# Access at http://localhost:5173
```

### Backend Only

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
# Access at http://localhost:8000
```

## Support

For issues:
1. Check `docker-compose logs [service-name]`
2. Verify Docker has enough resources (Settings → Resources)
3. Ensure ports 3000, 5678, 8000-8002 are not in use

---

**You're ready to experience Campus Pal!** 🎉
