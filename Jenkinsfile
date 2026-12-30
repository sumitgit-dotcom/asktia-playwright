
pipeline {
    agent any

    triggers {
        cron('0 13 * * *')
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(
            numToKeepStr: '30'
        ))
        timeout(time: 90, unit: 'MINUTES')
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

        stage('Install Chromium') {
            steps {
                bat 'npx.cmd playwright install chromium'
            }
        }

        stage('Daily Regression Suite') {
            steps {
                bat 'npx.cmd playwright test --config=playwright.regression.config.js --project=chromium'
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'reports/regression-html/**,test-results/regression/**',
                allowEmptyArchive: true
            )

            publishHTML(target: [
                reportName: 'Daily Regression HTML Report',
                reportDir: 'reports/regression-html',
                reportFiles: 'index.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }

        success {
            echo 'Daily regression execution PASSED.'
        }

        failure {
            echo 'Daily regression execution FAILED. Check the HTML report.'
        }

        cleanup {
            echo 'Regression pipeline completed.'
        }
    }
}
