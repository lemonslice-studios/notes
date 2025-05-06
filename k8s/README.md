# Six Notes Kubernetes Deployment

This directory contains Kubernetes configuration files for deploying the Six Notes application.

## Prerequisites

- Docker installed
- Kubernetes cluster
- kubectl configured to connect to your cluster
- (Optional) A domain name for the ingress

## Deployment Steps

### 1. Build the Docker Image

From the root directory of the project:

```bash
# Build the image
docker build -t six-notes:latest .

# (Optional) Tag and push to a container registry
docker tag six-notes:latest your-registry/six-notes:latest
docker push your-registry/six-notes:latest
```

### 2. Update the Deployment Configuration

Edit `deployment.yaml` to use your container image:

```yaml
image: your-registry/six-notes:latest
```

### 3. Update the Ingress Configuration

Edit `ingress.yaml` to use your domain:

```yaml
host: your-domain.com
```

Uncomment and configure TLS if needed.

### 4. Deploy to Kubernetes

```bash
# Create namespace (optional)
kubectl create namespace six-notes

# Apply configurations
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

### 5. Verify Deployment

```bash
# Check deployment status
kubectl get deployments -l app=six-notes

# Check pods
kubectl get pods -l app=six-notes

# Check service
kubectl get svc six-notes

# Check ingress
kubectl get ingress six-notes-ingress
```

## Configuration

- **deployment.yaml**: Defines the deployment with 2 replicas, resource limits, and health checks
- **service.yaml**: Exposes the application within the cluster
- **ingress.yaml**: Exposes the application to external traffic

## Scaling

To scale the application:

```bash
kubectl scale deployment six-notes --replicas=4
```

## Updating

To update the application with a new version:

```bash
# Build and push new image
docker build -t your-registry/six-notes:v2 .
docker push your-registry/six-notes:v2

# Update deployment
kubectl set image deployment/six-notes six-notes=your-registry/six-notes:v2
```
