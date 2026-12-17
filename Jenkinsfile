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

        stage('Login Test Suite') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    withEnv(['PLAYWRIGHT_HTML_OUTPUT_DIR=playwright-report/login']) {
                        bat 'npx.cmd playwright test tests/login.spec.js --project=chromium --workers=1 --reporter=html'
                    }
                }
            }
        }

        stage('Post Deployment Smoke Tests') {
    steps {
        bat 'npx.cmd playwright test tests/post-deployment-smoke.spec.js --project=chromium --workers=1'
    }
}
    }}

        stage('Signup Test Suite') {
            steps {
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    withEnv(['PLAYWRIGHT_HTML_OUTPUT_DIR=playwright-report/signup']) {
                        bat 'npx.cmd playwright test tests/signup.spec.js --project=chromium --workers=1 --reporter=html'
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**,test-results/**', allowEmptyArchive: true
        }

        success {
            echo 'Login and Signup suites completed successfully.'
        }

        unstable {
            echo 'One or more test suites failed. Check the Jenkins reports.'
        }

        failure {
            echo 'Jenkins pipeline failed. Check the console output.'
        }
    }
}
