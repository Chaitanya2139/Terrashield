# TerraShield — Global Natural Disaster Response & Coordination Platform

A cloud-native emergency management system built with modern DevOps practices.

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [DevOps Deliverables](#devops-deliverables)
- [Running Each Tool](#running-each-tool)

---

## Overview

TerraShield is a real-time emergency management platform that coordinates disaster response operations across agencies. It tracks active incidents (earthquakes, floods, hurricanes, wildfires), manages rescue resources, and connects emergency agencies globally.

---

## Architecture

See [docs/architecture-diagram.md](docs/architecture-diagram.md) for the full system architecture.
See [docs/deployment-diagram.md](docs/deployment-diagram.md) for the CI/CD deployment flow.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, nginx |
| Backend | Node.js, Express |
| Containerisation | Docker, Docker Compose |
| Orchestration | Kubernetes |
| Infrastructure | Terraform (AWS) |
| CI/CD | Jenkins |
| Monitoring | Prometheus, Grafana |
| Logging | ELK Stack (Elasticsearch, Logstash, Kibana) |
| Secret Management | HashiCorp Vault |
| Cloud | AWS (EC2, VPC, S3) |

---

## Project Structure

```
TerraShield/
├── backend/               # Node.js REST API
│   ├── server.js
│   ├── routes/
│   ├── Dockerfile
│   └── .dockerignore
├── frontend/              # React Dashboard
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── vite.config.js
├── docker-compose.yml     # Run entire app with one command
├── Jenkinsfile            # CI/CD pipeline definition
├── terraform/             # Infrastructure as Code (AWS)
│   ├── main.tf
│   ├── vpc.tf
│   ├── compute.tf
│   ├── variables.tf
│   └── outputs.tf
├── k8s/                   # Kubernetes deployment files
│   ├── namespace.yaml
│   ├── backend/
│   ├── frontend/
│   └── ingress.yaml
├── monitoring/            # Prometheus + Grafana
│   ├── docker-compose.yml
│   └── prometheus/
├── logging/               # ELK Stack
│   ├── docker-compose.yml
│   └── logstash/
├── vault/                 # HashiCorp Vault
│   ├── docker-compose.yml
│   └── config/
└── docs/                  # Documentation
    ├── architecture-diagram.md
    ├── deployment-diagram.md
    └── disaster-recovery-plan.md
```

---

## Quick Start

### Prerequisites
- Docker Desktop installed
- Node.js 18+

### Run locally (development)

```bash
# Terminal 1 — Backend
cd backend
npm install
npm start
# API runs at http://localhost:5001

# Terminal 2 — Frontend
cd frontend
npm install
npm start
# Dashboard runs at http://localhost:3000
```

### Run with Docker (production-like)

```bash
docker-compose up --build
# App runs at http://localhost:3000
# API runs at http://localhost:5001
```

---

## DevOps Deliverables

| # | Deliverable | Status | Location |
|---|------------|--------|----------|
| 1 | Working Application | ✅ | `frontend/` + `backend/` |
| 2 | GitHub Repository | ✅ | This repo |
| 3 | Dockerfile | ✅ | `frontend/Dockerfile`, `backend/Dockerfile` |
| 4 | Jenkins CI/CD Pipeline | ✅ | `Jenkinsfile` |
| 5 | Terraform Infrastructure | ✅ | `terraform/` |
| 6 | Kubernetes Deployment | ✅ | `k8s/` |
| 7 | Prometheus + Grafana | ✅ | `monitoring/` |
| 8 | ELK Stack Logging | ✅ | `logging/` |
| 9 | Vault Secret Management | ✅ | `vault/` |
| 10 | Architecture Diagram | ✅ | `docs/architecture-diagram.md` |
| 11 | Deployment Diagram | ✅ | `docs/deployment-diagram.md` |
| 12 | Disaster Recovery Plan | ✅ | `docs/disaster-recovery-plan.md` |
| 13 | Screenshots | ✅ | `docs/screenshots/` |
| 14 | Documentation | ✅ | This README |

---

## Running Each Tool

### Monitoring (Prometheus + Grafana)
```bash
cd monitoring
docker-compose up -d
# Prometheus: http://localhost:9090
# Grafana:    http://localhost:3001  (admin / terrashield123)
```

### Logging (ELK Stack)
```bash
cd logging
docker-compose up -d
# Kibana: http://localhost:5601
```

### Secret Management (Vault)
```bash
cd vault
docker-compose up -d
# Vault UI: http://localhost:8200
bash setup.sh   # first-time setup only
```

### Infrastructure (Terraform)
```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your AWS credentials
terraform init
terraform plan
terraform apply
```

### Kubernetes
```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/backend/
kubectl apply -f k8s/frontend/
kubectl apply -f k8s/ingress.yaml
kubectl get pods -n terrashield
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | System health check |
| GET | `/api/incidents` | List all incidents |
| POST | `/api/incidents` | Create new incident |
| PATCH | `/api/incidents/:id/status` | Update incident status |
| GET | `/api/resources` | List all resources |
| GET | `/api/agencies` | List all agencies |

---

## Disaster Recovery

See [docs/disaster-recovery-plan.md](docs/disaster-recovery-plan.md) for full recovery procedures.

- **RTO:** < 30 minutes
- **RPO:** < 1 hour
- **Uptime Target:** 99.9%
