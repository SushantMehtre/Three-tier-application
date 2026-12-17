# 🚀 Three-Tier E-commerce Application — End-to-End DevOps Project

## 📌 Project Overview

An end-to-end DevOps project demonstrating the containerization, deployment, CI/CD configuration, orchestration and monitoring of a three-tier MERN e-commerce application on AWS EC2.

This project implements a complete DevOps workflow using Docker, Kubernetes, Helm, Jenkins, Prometheus and Grafana.

## 🎯 Project Objectives

- Containerize frontend and backend applications using Docker.
- Deploy a three-tier application on AWS EC2.
- Manage containerized applications using Kubernetes.
- Simplify Kubernetes deployments using Helm.
- Configure automated CI/CD pipelines using Jenkins.
- Implement persistent storage for MongoDB.
- Monitor Kubernetes infrastructure using Prometheus and Grafana.
- Implement application health checks and deployment verification.

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Cloud Platform | AWS EC2 |
| Operating System | Ubuntu Linux |
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Web Server | Nginx |
| Containerization | Docker |
| Container Management | Docker Compose |
| Container Registry | Docker Hub |
| Orchestration | Kubernetes (K3s) |
| Package Management | Helm |
| CI/CD | Jenkins |
| Ingress Controller | Traefik |
| Monitoring | Prometheus |
| Visualization | Grafana |
| Version Control | Git and GitHub |

## Application Architecture

```text
                 User / Browser
                        |
                        v
                     AWS EC2
                        |
                 Traefik Ingress
                        |
                 Frontend Service
                        |
                React.js + Nginx
                        |
                 Backend Service
                        |
                Node.js + Express
                        |
                 MongoDB Service
                        |
                MongoDB StatefulSet
                        |
                 Persistent Volume
```

## 🔄 CI/CD Pipeline Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
Jenkins Pipeline
    |
    +-- Checkout Source Code
    +-- Validate Helm Chart
    +-- Build Frontend Image
    +-- Build Backend Image
    +-- Push Images to Docker Hub
    +-- Deploy Application using Helm
    +-- Verify Kubernetes Deployment
    +-- Perform Application Smoke Tests
    |
    v
Kubernetes Cluster
```

## 📊 Monitoring Architecture

```text
Kubernetes Cluster
        |
        +-- Node Exporter
        +-- Kube State Metrics
        +-- Kubelet Metrics
        |
        v
    Prometheus
        |
        v
      Grafana
        |
        v
Custom Monitoring Dashboard
```

## 📂 Project Structure

```text
Three-tier-application/
├── client/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .dockerignore
├── server/
│   ├── Dockerfile
│   └── .dockerignore
├── helm/
│   └── ecommerce/
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
├── .gitignore
├── Jenkinsfile
├── LICENSE
├── docker-compose.yml
├── get_helm.sh
├── install-k3s.sh
├── package.json
├── Screenshoot/
└── README.md
```

## ⚙️ DevOps Implementation

### 1. AWS Infrastructure

- Provisioned an Ubuntu EC2 instance.
- Configured SSH access and security groups.
- Configured the environment for containerized deployments.

### 2. Docker Containerization

- Created Dockerfiles for frontend and backend applications.
- Implemented multi-stage frontend builds.
- Configured Nginx for frontend serving and backend API routing.
- Configured Docker Compose for multi-container deployment.

### 3. Kubernetes Deployment

- Installed and configured a K3s Kubernetes cluster.
- Created separate frontend and backend Deployments.
- Configured Kubernetes Services for internal communication.
- Deployed MongoDB using a StatefulSet.
- Configured persistent volume claims for database storage.
- Configured Traefik Ingress for application access.

### 4. Helm Package Management

- Created a custom Helm chart.
- Managed application configuration using values.yaml.
- Configured Helm upgrades and deployment verification.
- Implemented rollback support for failed Helm upgrades.

### 5. Jenkins CI/CD

Configured a Jenkins pipeline containing eight stages:

1. Checkout Code
2. Validate Helm Chart
3. Build Frontend
4. Build Backend
5. Push to Docker Hub
6. Deploy to Kubernetes
7. Verify Deployment
8. Test Application

The pipeline uses build-specific Docker image tags and Jenkins credentials for registry authentication.

### 6. Prometheus and Grafana

Deployed the kube-prometheus-stack using Helm in a dedicated monitoring namespace.

Created a custom Grafana dashboard to visualize:

- Running application pods.
- Application CPU usage.
- Application memory usage.
- Container restarts.
- Deployment availability.
- EC2 CPU utilization.
- EC2 memory utilization.
- MongoDB pod readiness.

## 🐳 Docker Hub Images

- Frontend: `sushant018/ecommerce-frontend`
- Backend: `sushant018/ecommerce-backend`

## 🔍 Deployment Verification

Check Kubernetes nodes:

```bash
kubectl get nodes
```

Check application resources:

```bash
kubectl get all -n ecommerce
```

Check monitoring resources:

```bash
kubectl get pods -n monitoring
```

Check persistent storage:

```bash
kubectl get pvc -n ecommerce
```

Check Helm releases:

```bash
helm list -A
```

Verify application availability:

```bash
curl -I http://localhost:80
```

Verify backend API:

```bash
curl -fsS http://localhost/api/items
```

## 🔐 Security Implementation

- Kubernetes Secrets for database credentials.
- Jenkins Credentials Manager for Docker Hub authentication.
- Internal Kubernetes Services for database communication.
- Sensitive configuration excluded from Git.
- SSH tunneling for monitoring tools.
- Non-public MongoDB service.

## 🧩 Challenges and Troubleshooting

| Challenge | Resolution |
|---|---|
| Jenkins permission issues | Configured Docker and Kubernetes access |
| MongoDB startup failure | Configured pod security context |
| Helm deployment errors | Corrected YAML configuration |
| Backend database connectivity | Configured MongoDB service and credentials |
| Empty product catalogue | Imported sample product data |
| Prometheus port conflicts | Configured alternative port forwarding |
| Grafana authentication issues | Reset administrator credentials |

## 📚 Key Learnings

- Linux server administration.
- AWS cloud infrastructure.
- Docker image building and container networking.
- Kubernetes orchestration and service discovery.
- Helm deployment and rollback management.
- Jenkins CI/CD pipeline configuration.
- Infrastructure monitoring and visualization.
- Application troubleshooting and debugging.

##  Future Improvements

- GitHub webhook-based deployment triggers.
- Kubernetes Horizontal Pod Autoscaler.
- HTTPS and custom domain configuration.
- Trivy container security scanning.
- SonarQube code quality analysis.
- Alertmanager notifications.
- Grafana persistent storage.
- Least-privilege Kubernetes RBAC.
- Highly available Kubernetes infrastructure.

##  Author

**Sushant Mehtre**

Aspiring DevOps and Cloud Engineer

GitHub: SushantMehtre

##  Acknowledgements

The original MERN e-commerce application was sourced from Bereky/mern-ecommerce.

This project focuses on the DevOps implementation, cloud deployment, containerization, CI/CD configuration, Kubernetes orchestration and infrastructure monitoring of the application.
