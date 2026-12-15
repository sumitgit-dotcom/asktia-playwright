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

        stage('Run Playwright Tests') {
    steps {
        bat 'npx.cmd playwright test --project=chromium --workers=1'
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