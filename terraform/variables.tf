variable "aws_region" {
  description = "AWS region to deploy TerraShield infrastructure"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name prefix for all resources"
  type        = string
  default     = "terrashield"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "production"
}

variable "ami_id" {
  description = "Amazon Linux 2023 AMI ID (change per region)"
  type        = string
  default     = "ami-0c02fb55956c7d316"  # Amazon Linux 2023 us-east-1
}

variable "app_instance_type" {
  description = "EC2 instance type for the application server"
  type        = string
  default     = "t3.small"
}

variable "jenkins_instance_type" {
  description = "EC2 instance type for Jenkins (needs more memory)"
  type        = string
  default     = "t3.medium"
}

variable "monitoring_instance_type" {
  description = "EC2 instance type for monitoring stack"
  type        = string
  default     = "t3.medium"
}

variable "key_name" {
  description = "Name of your AWS EC2 key pair for SSH access"
  type        = string
}

variable "admin_cidr" {
  description = "Your IP address for SSH access (format: x.x.x.x/32)"
  type        = string
  default     = "0.0.0.0/0"
}

variable "github_username" {
  description = "Your GitHub username (used to clone the repo on startup)"
  type        = string
}
