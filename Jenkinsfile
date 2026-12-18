pipeline {

    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        CI = 'true'
        BASE_URL = 'https://sureshitacademy.in/hrms/login.php'
    }

    stages {

        stage('Execute Tests') {
            steps {
                echo 'Starting Playwright tests'
                bat 'node --version'
                bat 'npm --version'
                bat 'npm ci'
                bat 'npm run typecheck'
                bat 'npx playwright install chromium'

                withCredentials([
                    usernamePassword(
                        credentialsId: 'hrms-login',
                        usernameVariable: 'HRMS_USERNAME',
                        passwordVariable: 'HRMS_PASSWORD'
                    )
                ]) {
                    bat 'npm test'
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**,test-results/**',
                             allowEmptyArchive: true
        }

        success {
            echo 'Playwright tests passed!'
        }

        failure {
            echo 'Playwright tests failed!'
        }
    }
}