stage('Execute Tests') {
    steps {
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