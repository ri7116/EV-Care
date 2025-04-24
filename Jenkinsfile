// pipeline {
//     agent any

//     environment {
//         NODE_ENV = 'production'
//     }

//     stages {
//         stage('Clone Repository') {
//             steps {
//                 git branch: 'develop',
//                     //!직접 만든 젠킨스 credentialsId
//                     credentialsId: 'github-token',
//                     url: 'https://github.com/lab2m/pulse'
//             }
//         }

//         stage('Install Dependencies') {
//             steps {
//                 sh 'yarn install'
//             }
//         }

//         stage('Build') {
//             steps {
//                 sh 'yarn build'
//             }
//         }

//         stage('Test') {
//             steps {
//                 sh 'yarn test'
//             }
//         }
//     }

// 젠킨스 계정에 기본 설정된 이메일 리스트에 메일을 발송해줌
//     post {
//         always {
//             emailext(
//                 subject: "Jenkins Build Notification - ${currentBuild.fullDisplayName}",
//                 body: """
// Jenkins job has completed!

// Project: ${env.JOB_NAME}
// Build Number: ${env.BUILD_NUMBER}
// Status: ${currentBuild.currentResult}
// Build URL: ${env.BUILD_URL}
//                 """
//             )
//         }
//     }
// }
