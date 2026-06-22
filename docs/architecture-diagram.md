# TerraShield — Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          TERRASHIELD PLATFORM                               │
│                   Global Natural Disaster Response System                   │
└─────────────────────────────────────────────────────────────────────────────┘

                              ┌──────────────┐
                              │    USERS     │
                              │  (Agencies / │
                              │  Responders) │
                              └──────┬───────┘
                                     │ HTTPS
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            AWS CLOUD (us-east-1)                            │
│                                                                             │
│   ┌──────────────────────────────────────────────────────────────────────┐  │
│   │                    VPC: 10.0.0.0/16                                  │  │
│   │                                                                      │  │
│   │   ┌─────────────────────────┐  ┌─────────────────────────────────┐  │  │
│   │   │  Availability Zone A    │  │  Availability Zone B            │  │  │
│   │   │  (us-east-1a)           │  │  (us-east-1b)                   │  │  │
│   │   │  Subnet: 10.0.1.0/24   │  │  Subnet: 10.0.2.0/24           │  │  │
│   │   │                         │  │                                 │  │  │
│   │   │  ┌─────────────────┐    │  │  ┌─────────────────────────┐   │  │  │
│   │   │  │  App Server     │    │  │  │  Jenkins Server         │   │  │  │
│   │   │  │  (t3.small)     │    │  │  │  (t3.medium)            │   │  │  │
│   │   │  │                 │    │  │  │                         │   │  │  │
│   │   │  │  ┌───────────┐  │    │  │  │  Port: 8080             │   │  │  │
│   │   │  │  │ Frontend  │  │    │  │  │  CI/CD Pipeline         │   │  │  │
│   │   │  │  │ (nginx)   │  │    │  │  └─────────────────────────┘   │  │  │
│   │   │  │  │ Port: 80  │  │    │  │                                 │  │  │
│   │   │  │  └─────┬─────┘  │    │  │  ┌─────────────────────────┐   │  │  │
│   │   │  │        │        │    │  │  │  Monitoring Server      │   │  │  │
│   │   │  │  ┌─────▼─────┐  │    │  │  │  (t3.medium)            │   │  │  │
│   │   │  │  │ Backend   │  │    │  │  │                         │   │  │  │
│   │   │  │  │ API       │  │    │  │  │  Prometheus :9090       │   │  │  │
│   │   │  │  │ Port:5001 │  │    │  │  │  Grafana    :3001       │   │  │  │
│   │   │  │  └───────────┘  │    │  │  │  Kibana     :5601       │   │  │  │
│   │   │  └─────────────────┘    │  │  │  Vault      :8200       │   │  │  │
│   │   └─────────────────────────┘  │  └─────────────────────────┘   │  │  │
│   │                                └─────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘

## Component Breakdown

┌─────────────────┬────────────────────────────────────────────────────────┐
│ Component        │ Technology / Purpose                                   │
├─────────────────┼────────────────────────────────────────────────────────┤
│ Frontend         │ React (Vite) → nginx → Docker container               │
│ Backend API      │ Node.js + Express → Docker container                  │
│ Container Mgmt   │ Docker + Docker Compose (local), Kubernetes (prod)    │
│ Infrastructure   │ Terraform → AWS VPC, EC2, Security Groups             │
│ CI/CD            │ Jenkins Pipeline → Build → Test → Push → Deploy       │
│ Monitoring       │ Prometheus (metrics) + Grafana (dashboards)           │
│ Logging          │ ELK Stack: Elasticsearch + Logstash + Kibana          │
│ Secret Mgmt      │ HashiCorp Vault (API keys, passwords, tokens)         │
│ Orchestration    │ Kubernetes (2 replicas, rolling updates, health checks)│
└─────────────────┴────────────────────────────────────────────────────────┘
```
