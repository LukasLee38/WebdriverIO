
class LoginPage{

    get usernameTextbox(){
        return $('#m_id')
    }

    get passwordTextbox(){
        return $('#m_pwd')
    }
    get loginButton(){
        return $('input[type="submit"]')
    }
    get loginMessage(){
        return $('p strong')
    }

    async login(m_id,m_pwd){
        await this.usernameTextbox.setValue(m_id)
        await this.passwordTextbox.setValue(m_pwd)
        await this.loginButton.click()
    }

    async checkMessage(msg){
        await expect(this.loginMessage).toHaveText(msg)
    }
}

module.exports = new LoginPage()