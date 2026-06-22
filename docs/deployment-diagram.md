# TerraShield — Deployment Diagram

## How code goes from developer laptop to production

```
 DEVELOPER LAPTOP
 ┌─────────────────┐
 │  Write Code     │
 │  (React/Node)   │
 └────────┬────────┘
          │ git push
          ▼
 GITHUB REPOSITORY
 ┌─────────────────┐
 │  Source Code    │
 │  + Dockerfile   │
 │  + Jenkinsfile  │
 │  + k8s yamls    │
 └────────┬────────┘
          │ webhook triggers
          ▼
 JENKINS SERVER (AWS EC2)
 ┌────────────────────────────────────────────────────┐
 │                                                    │
 │  Stage 1: CHECKOUT                                 │
 │  └─ git clone from GitHub                         │
 │                                                    │
 │  Stage 2: TEST                                     │
 │  └─ npm install + health check                    │
 │                                                    │
 │  Stage 3: BUILD DOCKER IMAGES                      │
 │  ├─ docker build terrashield-backend:v42           │
 │  └─ docker build terrashield-frontend:v42          │
 │                                                    │
 │  Stage 4: PUSH TO REGISTRY                         │
 │  ├─ docker push terrashield-backend:v42            │
 │  └─ docker push terrashield-frontend:v42           │
 │                                                    │
 │  Stage 5: DEPLOY TO KUBERNETES                     │
 │  ├─ kubectl apply -f k8s/                         │
 │  └─ kubectl rollout status (verify)               │
 │                                                    │
 └──────────────────────────┬─────────────────────────┘
                            │
                            ▼
 KUBERNETES CLUSTER (AWS EC2)
 ┌────────────────────────────────────────────────────┐
 │  Namespace: terrashield                            │
 │                                                    │
 │  ┌──────────────────┐   ┌──────────────────────┐  │
 │  │ backend Pod #1   │   │ backend Pod #2        │  │
 │  │ (terrashield-    │   │ (terrashield-         │  │
 │  │  backend:v42)    │   │  backend:v42)         │  │
 │  └──────────────────┘   └──────────────────────┘  │
 │                                                    │
 │  ┌──────────────────┐   ┌──────────────────────┐  │
 │  │ frontend Pod #1  │   │ frontend Pod #2       │  │
 │  │ (terrashield-    │   │ (terrashield-         │  │
 │  │  frontend:v42)   │   │  frontend:v42)        │  │
 │  └──────────────────┘   └──────────────────────┘  │
 │                                                    │
 │  Services: ClusterIP (backend) + LoadBalancer      │
 │  Ingress:  terrashield.local → routes traffic      │
 └────────────────────────────────────────────────────┘
          │
          │ metrics scraped every 15s
          ▼
 MONITORING (Prometheus + Grafana)
 ┌────────────────────────────────────────────────────┐
 │  Prometheus :9090  → collects metrics              │
 │  Grafana    :3001  → displays dashboards           │
 │  Node Exporter    → system CPU/RAM/Disk metrics    │
 └────────────────────────────────────────────────────┘
          │
          │ logs streamed
          ▼
 LOGGING (ELK Stack)
 ┌────────────────────────────────────────────────────┐
 │  Logstash  :5044  → receives + filters logs        │
 │  Elasticsearch    → stores and indexes logs        │
 │  Kibana    :5601  → search and visualise logs      │
 └────────────────────────────────────────────────────┘
```

## Rolling Update Flow (Zero Downtime)

```
Old: [backend:v41] [backend:v41]   ← both pods running

Step 1: start new pod
        [backend:v41] [backend:v41] [backend:v42 starting...]

Step 2: new pod passes health check
        [backend:v41] [backend:v41] [backend:v42 READY]

Step 3: remove one old pod
        [backend:v41] [backend:v42]

Step 4: start second new pod
        [backend:v41] [backend:v42] [backend:v42 starting...]

Step 5: remove last old pod
        [backend:v42] [backend:v42]   ← update complete, zero downtime
```
