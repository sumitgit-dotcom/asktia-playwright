pipeline {

    agent any

    environment {
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm.cmd ci'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx.cmd playwright install chromium firefox webkit'
            }
        }

        stage('Execute UI Tests') {
            steps {
                bat 'npx.cmd playwright test'
            }
        }

    }

    post {

        always {

            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )

            junit(
                testResults: 'test-results/results.xml',
                allowEmptyResults: true
            )

        }

    }

}