pipeline {
    agent any

    environment {
        NODE_ENV = 'production'
    }

    stages {
        stage('Clone Repository') {
            steps {
                git branch: 'main',
                    //젠킨스에서 설정한 Id임 주의!
                    credentialsId: 'github-token',
                    url: 'https://github.com/ri7116/EV-Care.git'
            }
        }

        //1. CD 부분 나중에 배포시 추가 하면됨
        // stage('Install Dependencies') {
        //     steps {
        //         sh 'npm install'
        //     }
        // }

        // stage('Build') {
        //     steps {
        //         sh 'npm run build'
        //     }
        // }

        // stage('Test') {
        //     steps {
        //         sh 'npm test'
        //     }
        // }
    }

    post {
        always {
            emailext(
                subject: "Jenkins Build Notification - ${currentBuild.fullDisplayName}",
                body: """
Jenkins job has completed.

Project: ${env.JOB_NAME}
Build Number: ${env.BUILD_NUMBER}
Status: ${currentBuild.currentResult}
Build URL: ${env.BUILD_URL}
                """
                // to 생략 시 Jenkins 기본 수신자들에게 발송됨
            )
        }
    }
}
