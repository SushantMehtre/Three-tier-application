pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        FRONTEND_IMAGE = 'sushant018/ecommerce-frontend'
        BACKEND_IMAGE = 'sushant018/ecommerce-backend'
        IMAGE_TAG = "build-${BUILD_NUMBER}"
        KUBECONFIG = '/var/lib/jenkins/.kube/config'
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Validate Helm Chart') {
            steps {
                sh 'helm lint helm/ecommerce'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'docker build -t $FRONTEND_IMAGE:$IMAGE_TAG ./client'
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t $BACKEND_IMAGE:$IMAGE_TAG ./server'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        export DOCKER_CONFIG=$(mktemp -d)
                        trap 'rm -rf "$DOCKER_CONFIG"' EXIT

                        echo "$DOCKER_TOKEN" | docker login \
                        -u "$DOCKER_USER" --password-stdin

                        docker push $FRONTEND_IMAGE:$IMAGE_TAG
                        docker push $BACKEND_IMAGE:$IMAGE_TAG
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                    helm upgrade ecommerce ./helm/ecommerce \
                    --namespace ecommerce \
                    --set frontend.image.repository=$FRONTEND_IMAGE \
                    --set-string frontend.image.tag=$IMAGE_TAG \
                    --set backend.image.repository=$BACKEND_IMAGE \
                    --set-string backend.image.tag=$IMAGE_TAG \
                    --atomic \
                    --wait \
                    --timeout 10m
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    kubectl get pods -n ecommerce
                    kubectl get svc -n ecommerce
                    kubectl get ingress -n ecommerce
                    helm list -n ecommerce
                '''
            }
        }

        stage('Test Application') {
            steps {
                sh '''
                    curl -fsS http://localhost:80/ > /dev/null
                    curl -fsS http://localhost:80/api/items > /dev/null
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Deployment Successful!'
        }

        failure {
            echo 'Pipeline Failed! Check Console Output.'
        }
    }
}
