pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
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

        stage('Install Playwright Browser') {
            steps {
                bat 'npx.cmd playwright install chromium'
            }
        }

        stage('Login Tests') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    bat 'npx.cmd playwright test tests/login.spec.js --project=chromium --workers=1'
                }
            }
        }

        stage('Signup Tests') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    bat 'npx.cmd playwright test tests/signup.spec.js --project=chromium --workers=1'
                }
            }
        }

        stage('Post Deployment Smoke Tests') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    bat 'npx.cmd playwright test tests/post-deployment-smoke.spec.js --project=chromium --workers=1'
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**,test-results/**', allowEmptyArchive: true
        }

        success {
            echo 'All Playwright test stages completed successfully.'
        }

        unstable {
            echo 'One or more test stages failed. Check the Jenkins console output.'
        }

        failure {
            echo 'Jenkins pipeline failed. Check the console output.'
        }
    }
}
