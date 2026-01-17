# n8n Quick Deployment Guide

## ✅ **DEPLOYED - n8n Running**

**Access**: http://localhost:5678  
**Username**: admin  
**Password**: admin123

---

## 🚀 What's Running

**Container**: `campus_pal_n8n`  
**Image**: `n8nio/n8n:latest`  
**Port**: 5678

---

## 📋 Import Workflows

### Step 1: Access n8n
Navigate to: http://localhost:5678

### Step 2: Login
- Username: `admin`
- Password: `admin123`

### Step 3: Import Workflows

**Method 1: Via UI**
1. Click "Workflows" → "Import from File"
2. Select `n8n/workflows/feedback_processing.json`
3. Click "Import"
4. Repeat for `edge_signal_ingestion.json`

**Method 2: Copy to Container**
```bash
docker cp n8n/workflows/feedback_processing.json campus_pal_n8n:/workflows/
docker cp n8n/workflows/edge_signal_ingestion.json campus_pal_n8n:/workflows/
```

---

## 🔌 Configure Webhooks

### Feedback Processing Workflow
**Webhook URL**: `http://localhost:5678/webhook/feedback`

**Connect to Backend**:
- Add this endpoint to your feedback API
- POST feedback data to webhook

### Edge Signal Ingestion
**Webhook URL**: `http://localhost:5678/webhook/edge-signals`

**Connect to Edge Service**:
- Configure edge to send signals here
- Real-time queue/occupancy updates

---

## 🎯 Demo Points

**Show Judges**:
1. n8n UI at localhost:5678
2. Visual workflow builder
3. Integration with backend/edge
4. Async processing architecture

**Say**:
> "n8n handles our async automation - feedback processing and edge signal aggregation. These workflows run in the background so user requests stay fast. It also triggers model retraining when we hit certain thresholds."

---

## 📊 Workflows Overview

### 1. Feedback Processing
- **Trigger**: Webhook from `/feedback` API
- **Actions**:
  - Validate feedback
  - Store in database
  - Calculate aggregates
  - Queue for model update

### 2. Edge Signal Ingestion
- **Trigger**: Webhook from Edge service
- **Actions**:
  - Parse queue/occupancy data
  - Update Redis cache
  - Notify backend of changes
  - Trigger re-ranking if needed

---

## ✅ Verification

**Check if running**:
```bash
docker ps | findstr n8n
```

**Check logs**:
```bash
docker logs campus_pal_n8n
```

**Test access**:
```bash
curl http://localhost:5678
```

---

## 🛠️ Management Commands

**Stop**:
```bash
docker stop campus_pal_n8n
```

**Start**:
```bash
docker start campus_pal_n8n
```

**Remove**:
```bash
docker rm -f campus_pal_n8n
```

**Restart**:
```bash
docker restart campus_pal_n8n
```

---

## 🎓 For AMD Slingshot Demo

**Optional Enhancement**:
- n8n shows production thinking
- Visual workflow automation
- Enterprise-grade async processing

**Core Demo Focus**:
- Multi-agent AI (primary)
- AMD hardware integration (primary)
- n8n workflows (secondary)

---

**Status**: ✅ n8n Deployed & Ready  
**Access**: http://localhost:5678 (admin/admin123)
