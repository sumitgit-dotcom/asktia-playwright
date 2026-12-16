pipeline {

    agent any

    triggers {
        cron('TZ=Asia/Kolkata\n0 19 * * *')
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
                bat 'npx.cmd playwright install chromium'
            }
        }

        stage('Website Smoke Suite') {
            steps {
                bat 'npx.cmd playwright test tests/site-smoke.spec.js --project=chromium --workers=1'
            }
        }

    }

    post {

        always {

            archiveArtifacts artifacts: 'test-results/**,playwright-report/**',
                allowEmptyArchive: true

            publishHTML(target: [
                reportName: 'Playwright HTML Report',
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

        }

    }

}