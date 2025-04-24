pipeline {
    agent any

    environment {
        NODE_ENV = 'production'
    }

    stages {
        stage('Clone Repository') {
            steps {
                git branch: 'main',
                    //젠킨스에 설정한 credentialsId임
                    credentialsId: 'github-token',
                    url: 'https://github.com/ri7116/EV-Care.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
}

// pipeline {
//     agent any

//     stages {
//         stage('Email Notify') {
//             steps {
//                 emailext(
//                     subject: '✅ Jenkins: 커밋 감지됨',
//                     body: 'GitHub에서 커밋이 감지되어 Jenkins Job이 실행되었습니다.'
//                     // to 생략 가능!
//                 )
//             }
//         }
//     }
// }

pipeline {
    agent any

    environment {
        NODE_ENV = 'production'
    }

    stages {
        stage('Clone Repository') {
            steps {
                // GitHub에서 private repository를 클론합니다.
                // credentialsId는 Jenkins에 등록된 GitHub Personal Access Token 사용
                git branch: 'main',
                    credentialsId: 'github-token',
                    url: 'https://github.com/ri7116/EV-Care.git'

                // 🔽 명시적으로 pull을 추가하고 싶다면 아래처럼 가능
                // sh 'git pull origin main'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }

    post {
        always {
            emailext(
                subject: "📬 Jenkins 빌드 알림 - ${currentBuild.fullDisplayName}",
                body: """
                    빌드 결과: ${currentBuild.currentResult}
                    프로젝트: ${env.JOB_NAME}
                    빌드 번호: ${env.BUILD_NUMBER}
                    Git 커밋: ${env.GIT_COMMIT}
                    링크: ${env.BUILD_URL}
                """
                // to 생략 → Jenkins에 설정된 Default Recipients로 발송됨
            )
        }
    }
}
