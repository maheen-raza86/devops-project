pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "maheen86/todo-app"
        DOCKER_TAG = "v${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Pulling code from GitHub...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                dir('app/backend') {
                    bat 'npm install'
                }
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running tests...'
                dir('app/backend') {
                    bat 'npm test'
                }
            }
        }

        stage('Security Scan') {
            steps {
                echo 'Running Trivy security scan...'
                bat '"C:\\Users\\Dell\\AppData\\Local\\Microsoft\\WinGet\\Links\\trivy.exe" fs --exit-code 0 --severity HIGH,CRITICAL app/backend'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image...'
                bat "docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} app/backend/"
                bat "docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_IMAGE}:latest"
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deployment complete!'
                bat "docker stop todo-app || true"
                bat "docker rm todo-app || true"
                bat "docker run -d -p 3001:3000 --name todo-app ${DOCKER_IMAGE}:latest"
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed! Check the logs.'
        }
    }
}
