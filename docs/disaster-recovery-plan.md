# TerraShield — Disaster Recovery Plan (DRP)

**Document Version:** 1.0
**Project:** TerraShield Emergency Management Platform
**Last Updated:** June 2026

---

## 1. Overview

This document defines the procedures to recover TerraShield operations following infrastructure failures, cyberattacks, regional cloud outages, or application crashes. As TerraShield coordinates emergency response during real-world disasters, platform availability is critical.

---

## 2. Recovery Objectives

| Objective | Target | Meaning |
|-----------|--------|---------|
| **RTO** (Recovery Time Objective) | < 30 minutes | Maximum acceptable downtime |
| **RPO** (Recovery Point Objective) | < 1 hour | Maximum acceptable data loss |
| **Uptime SLA** | 99.9% | Max 8.7 hours downtime per year |

---

## 3. Failure Scenarios & Response Procedures

### Scenario A — Application Pod Crash

**What happens:** A Kubernetes pod running the backend or frontend crashes.

**Automatic recovery:** Kubernetes automatically restarts crashed pods. No manual action needed in most cases.

**Manual verification steps:**
```bash
# Check pod status
kubectl get pods -n terrashield

# If pod is stuck in CrashLoopBackOff, check logs
kubectl logs <pod-name> -n terrashield

# Force restart deployment
kubectl rollout restart deployment/terrashield-backend -n terrashield
```

**Expected recovery time:** 1–3 minutes (automatic)

---

### Scenario B — Entire Application Server Failure

**What happens:** The AWS EC2 app server becomes unresponsive or terminates.

**Steps:**
1. SSH into the server and check status:
   ```bash
   systemctl status docker
   docker ps -a
   ```
2. If server is dead, launch a new EC2 instance using Terraform:
   ```bash
   terraform apply   # recreates the server automatically
   ```
3. Verify application is running:
   ```bash
   curl http://<new-ip>/api/health
   ```

**Expected recovery time:** 10–15 minutes

---

### Scenario C — AWS Regional Outage (us-east-1 goes down)

**What happens:** Entire AWS region becomes unavailable (rare but planned for).

**Steps:**
1. Change Terraform region variable to backup region (us-west-2):
   ```hcl
   # terraform/terraform.tfvars
   aws_region = "us-west-2"
   ami_id     = "ami-0eb9d67c52f5c80e5"   # Amazon Linux 2023 us-west-2
   ```
2. Apply infrastructure in backup region:
   ```bash
   terraform init -reconfigure
   terraform apply
   ```
3. Update DNS to point to new region's IP addresses.

**Expected recovery time:** 20–30 minutes

---

### Scenario D — Database / Data Loss

**What happens:** Application data (incidents, resources, agencies) is lost due to server crash.

**Current state:** Data is stored in-memory (suitable for exam). In production:

**Backup procedure (production):**
```bash
# Create daily backup
pg_dump -U terrashield_user terrashield_db > backup-$(date +%F).sql

# Upload to S3
aws s3 cp backup-$(date +%F).sql s3://terrashield-backups/
```

**Restore procedure:**
```bash
aws s3 cp s3://terrashield-backups/backup-2026-06-20.sql .
psql -U terrashield_user terrashield_db < backup-2026-06-20.sql
```

---

### Scenario E — Jenkins Server Failure (CI/CD Down)

**What happens:** Jenkins becomes unavailable; deployments cannot run.

**Steps:**
1. Jenkins data is stored in a Docker volume (`jenkins_home`). Restart container:
   ```bash
   docker restart jenkins
   ```
2. If the server is dead, recreate with Terraform and restore volume from backup:
   ```bash
   terraform apply
   docker volume create jenkins_home
   # restore from S3 backup
   aws s3 cp s3://terrashield-backups/jenkins_home.tar.gz .
   tar -xzf jenkins_home.tar.gz -C /var/lib/docker/volumes/jenkins_home/
   docker start jenkins
   ```

**Expected recovery time:** 15–20 minutes

---

### Scenario F — Vault (Secret Manager) Failure

**What happens:** Vault becomes sealed or unreachable; application cannot retrieve secrets.

**Steps:**
1. Restart Vault container:
   ```bash
   docker restart terrashield-vault
   ```
2. Unseal Vault (requires 2 of 3 unseal keys — stored offline securely):
   ```bash
   export VAULT_ADDR='http://localhost:8200'
   vault operator unseal <KEY_1>
   vault operator unseal <KEY_2>
   ```
3. Verify secrets are accessible:
   ```bash
   vault kv get terrashield/backend
   ```

**Expected recovery time:** 5 minutes

---

### Scenario G — Cyberattack / Security Breach

**Steps:**
1. **Immediately isolate** the affected server:
   ```bash
   # Block all inbound traffic via AWS Security Group
   aws ec2 revoke-security-group-ingress --group-id <sg-id> --protocol all --cidr 0.0.0.0/0
   ```
2. Take a snapshot of the server for forensic analysis.
3. Rotate all secrets in Vault:
   ```bash
   vault kv put terrashield/backend jwt_secret="$(openssl rand -base64 32)"
   ```
4. Deploy a fresh server from Terraform.
5. Review Kibana logs for the attack vector.

**Expected recovery time:** 30–45 minutes

---

## 4. Backup Schedule

| Data | Frequency | Storage Location |
|------|-----------|-----------------|
| Application data | Every 6 hours | AWS S3 |
| Jenkins config | Daily | AWS S3 |
| Vault secrets | On every change | Encrypted offline |
| Terraform state | On every apply | AWS S3 (tfstate) |

---

## 5. Emergency Contact & Escalation

| Level | Who | When |
|-------|-----|------|
| L1 | On-call DevOps Engineer | Any alert from Grafana |
| L2 | Platform Lead | If RTO > 15 minutes |
| L3 | Executive Leadership | If regional outage or breach |

---

## 6. Recovery Testing Schedule

| Test Type | Frequency |
|-----------|-----------|
| Pod failure simulation | Monthly |
| Full server failover drill | Quarterly |
| Regional failover drill | Bi-annually |
| Backup restore test | Monthly |

---

## 7. Tools Used for Recovery

| Tool | Purpose |
|------|---------|
| Terraform | Rebuild infrastructure in minutes |
| Kubernetes | Auto-restarts failed containers |
| Prometheus + Grafana | Detects failures via alerts |
| ELK Stack | Logs help diagnose what went wrong |
| HashiCorp Vault | Re-issue secrets after breach |
| AWS S3 | Stores all backups |
