import { AbstractPage } from "./AbstractPage";
import { Locator, Page } from "@playwright/test";
import { WebActions } from "../functions/WebActions";


export default class AdminDashboardPage extends AbstractPage {
    private readonly totalUsersCard: Locator;
    private readonly publishedCoursesCard: Locator;
    private readonly openTicketsCard: Locator;

    constructor(page: Page){
        const totalUsersCard = page.getByTestId('admin-total-users-summary-card');
        super(page, totalUsersCard);
        this.totalUsersCard = totalUsersCard;
        this.publishedCoursesCard = page.getByTestId('admin-published-courses-summary-card');
        this.openTicketsCard = page.getByTestId('admin-open-tickets-summary-card');
    }

    async isTotalUsersCardVisible(): Promise<boolean>{
        return this.webActions.isElementVisible(this.totalUsersCard);
    }
    async isPublishedCoursesCardVisible(): Promise<boolean>{
        return this.webActions.isElementVisible(this.publishedCoursesCard );
        }

    async isOpenTicketsVisible(): Promise<boolean>{
        return this.webActions.isElementVisible(this.openTicketsCard);

    }
}