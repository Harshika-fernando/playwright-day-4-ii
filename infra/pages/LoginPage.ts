import { Locator, Page } from "@playwright/test";
import StudentDashboardPage from "./StudentDashboardPage";
import { AbstractPage } from "./AbstractPage";
import AdminDashboardPage from "./AdminDashboardPage";


export default class LoginPage extends AbstractPage {

    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly loginMessage: Locator;
    private readonly createAccountLink: Locator;


    //creating constructor

    constructor(page: Page){
        const emailInput = page.locator("//input[@id='email']");
        super(page, emailInput);       
        this.emailInput = emailInput;
        this.passwordInput = page.getByTestId('password-input');
        this.loginButton = page.getByTestId('login-button');
        this.loginMessage = page.getByTestId('login-message');
        this.createAccountLink= page.getByTestId('create-account-link');
    }

    public async navigateToLoginPage(url: string): Promise<this>{
        await this.page.goto(url);
        return this;
    }

    public async enterEmail(email: string): Promise<this>{
        await this.webActions.typeOnElement(this.emailInput, email);
        return this;
    }

    public async enterPassword(password: string): Promise<this>{
        await this.webActions.typeOnElement(this.passwordInput, password);
        return this;
    }

    public async clickLoginButton(): Promise<StudentDashboardPage | AdminDashboardPage> {
        await this.webActions.click(this.loginButton);
        await this.page.waitForTimeout(2000); // Wait for 2 seconds to allow the page to load after login
        const pageUrl = this.page.url();
        if (pageUrl.includes('admin-dashbard.html')) {
            return new AdminDashboardPage(this.page);
        } else {
            return new StudentDashboardPage(this.page);
        }
    }

}