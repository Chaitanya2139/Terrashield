#!/bin/bash
# Run this once after starting Vault for the first time

export VAULT_ADDR='http://localhost:8200'

echo "=== Initialising Vault ==="
vault operator init -key-shares=3 -key-threshold=2 > /tmp/vault_init.txt
cat /tmp/vault_init.txt

echo ""
echo "=== IMPORTANT: Save the keys above. You need 2 of 3 to unseal. ==="
echo ""

# Unseal with first 2 keys (copy from above output)
read -p "Enter Unseal Key 1: " KEY1
read -p "Enter Unseal Key 2: " KEY2
read -p "Enter Root Token: "   TOKEN

vault operator unseal "$KEY1"
vault operator unseal "$KEY2"

export VAULT_TOKEN="$TOKEN"

echo "=== Enabling KV secrets engine ==="
vault secrets enable -path=terrashield kv-v2

echo "=== Storing TerraShield application secrets ==="
vault kv put terrashield/backend \
  node_env="production" \
  api_port="5001" \
  jwt_secret="$(openssl rand -base64 32)"

vault kv put terrashield/database \
  db_host="localhost" \
  db_port="5432" \
  db_name="terrashield" \
  db_user="terrashield_user" \
  db_password="$(openssl rand -base64 16)"

vault kv put terrashield/monitoring \
  grafana_admin_password="$(openssl rand -base64 16)" \
  prometheus_token="$(openssl rand -base64 16)"

echo ""
echo "=== Secrets stored. Read them with: ==="
echo "vault kv get terrashield/backend"
echo "vault kv get terrashield/database"
