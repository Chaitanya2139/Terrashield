pipeline {
    agent any

    environment {
        DOCKER_IMAGE_BACKEND  = "terrashield-backend"
        DOCKER_IMAGE_FRONTEND = "terrashield-frontend"
        DOCKER_TAG            = "${env.BUILD_NUMBER}"
        REGISTRY              = "docker.io/terrashield"
    }

    stages {

        stage('Checkout') {
            steps {
                echo '--- Pulling latest code from GitHub ---'
                checkout scm
            }
        }

        stage('Install & Test Backend') {
            steps {
                dir('backend') {
                    echo '--- Installing backend dependencies ---'
                    sh 'npm install'
                    echo '--- Running backend health check ---'
                    sh 'node -e "require(\"./server.js\")" &'
                    sh 'sleep 3'
                    sh 'curl -f http://localhost:5001/api/health || exit 1'
                    sh 'pkill -f "node server.js" || true'
                }
            }
        }

        stage('Install & Build Frontend') {
            steps {
                dir('frontend') {
                    echo '--- Installing frontend dependencies ---'
                    sh 'npm install'
                    echo '--- Building React app ---'
                    sh 'npm run build'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                echo '--- Building backend Docker image ---'
                sh "docker build -t ${DOCKER_IMAGE_BACKEND}:${DOCKER_TAG} ./backend"
                sh "docker tag ${DOCKER_IMAGE_BACKEND}:${DOCKER_TAG} ${DOCKER_IMAGE_BACKEND}:latest"

                echo '--- Building frontend Docker image ---'
                sh "docker build -t ${DOCKER_IMAGE_FRONTEND}:${DOCKER_TAG} ./frontend"
                sh "docker tag ${DOCKER_IMAGE_FRONTEND}:${DOCKER_TAG} ${DOCKER_IMAGE_FRONTEND}:latest"
            }
        }

        stage('Push Docker Images') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh 'echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin'
                    sh "docker push ${REGISTRY}/${DOCKER_IMAGE_BACKEND}:${DOCKER_TAG}"
                    sh "docker push ${REGISTRY}/${DOCKER_IMAGE_FRONTEND}:${DOCKER_TAG}"
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                echo '--- Deploying to Kubernetes cluster ---'
                sh 'kubectl apply -f k8s/namespace.yaml'
                sh 'kubectl apply -f k8s/backend/'
                sh 'kubectl apply -f k8s/frontend/'
                sh 'kubectl apply -f k8s/ingress.yaml'
                sh "kubectl set image deployment/terrashield-backend backend=${DOCKER_IMAGE_BACKEND}:${DOCKER_TAG} -n terrashield"
                sh "kubectl set image deployment/terrashield-frontend frontend=${DOCKER_IMAGE_FRONTEND}:${DOCKER_TAG} -n terrashield"
                sh 'kubectl rollout status deployment/terrashield-backend -n terrashield'
                sh 'kubectl rollout status deployment/terrashield-frontend -n terrashield'
            }
        }

        stage('Verify Deployment') {
            steps {
                echo '--- Verifying all pods are running ---'
                sh 'kubectl get pods -n terrashield'
                sh 'kubectl get services -n terrashield'
            }
        }
    }

    post {
        success {
            echo '=== DEPLOYMENT SUCCESSFUL === TerraShield is live ==='
        }
        failure {
            echo '=== DEPLOYMENT FAILED === Check logs above ==='
        }
        always {
            echo '--- Cleaning up local Docker images ---'
            sh "docker rmi ${DOCKER_IMAGE_BACKEND}:${DOCKER_TAG} || true"
            sh "docker rmi ${DOCKER_IMAGE_FRONTEND}:${DOCKER_TAG} || true"
        }
    }
}
