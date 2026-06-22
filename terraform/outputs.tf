output "app_server_public_ip" {
  description = "Public IP of the TerraShield application server"
  value       = aws_instance.app_server.public_ip
}

output "jenkins_server_public_ip" {
  description = "Public IP of the Jenkins CI/CD server"
  value       = aws_instance.jenkins_server.public_ip
}

output "monitoring_server_public_ip" {
  description = "Public IP of the Prometheus/Grafana monitoring server"
  value       = aws_instance.monitoring_server.public_ip
}

output "app_url" {
  description = "TerraShield application URL"
  value       = "http://${aws_instance.app_server.public_ip}"
}

output "jenkins_url" {
  description = "Jenkins dashboard URL"
  value       = "http://${aws_instance.jenkins_server.public_ip}:8080"
}

output "grafana_url" {
  description = "Grafana monitoring dashboard URL"
  value       = "http://${aws_instance.monitoring_server.public_ip}:3001"
}

output "kibana_url" {
  description = "Kibana log dashboard URL"
  value       = "http://${aws_instance.monitoring_server.public_ip}:5601"
}

output "vpc_id" {
  description = "ID of the TerraShield VPC"
  value       = aws_vpc.terrashield.id
}
