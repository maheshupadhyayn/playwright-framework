const CommonFunctions = require("../../commonFunctions/CommonFunctions");
//const CommonFunctions = require("../commonFunction");
class Register extends CommonFunctions {
    constructor(page) {
        super(page);
        this.page = page;
        this.usernameInput = "input[name='name']";
        this.passwordInput = "input[name='password']";
        this.confPasswordInput = "input[name='confirmpassword']";
        this.loginButton = "text=LOGIN";
    }

    async navigate() {
        await this.page.goto('https://www.knowledgeware.in/final.html');
    }

    async enterUsername(username) {
        await this.type(this.usernameInput, username);
    }

    async enterPassword(password) {
        await this.type(this.passwordInput, password);
    }

    async enterConfirmPassword(confPassword) {
        await this.type(this.confPasswordInput, confPassword);
    }

    async clickLogin() {
        await this.click(this.loginButton);
    }

    async verifyDashboardLoaded() {
        await this.waitForTitle("Reg2"); // <-- dynamic title check
    }

    async login(username, password, confirmpassword) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.enterConfirmPassword(confirmpassword);
        await this.clickLogin();
        await this.verifyDashboardLoaded();
    }
}
module.exports = Register;