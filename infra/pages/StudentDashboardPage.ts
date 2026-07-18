import { Locator, Page } from "@playwright/test";
import { AbstractPage } from "./AbstractPage";

export default class StudentDashboardPage extends AbstractPage {
    
    private readonly editProfileButton: Locator;
    private readonly activeCoursesCard: Locator;
    private readonly assignmentDueCard: Locator;
    private readonly averageProgressCard: Locator;

    
    constructor(page: Page){
        const editProfileButton = page.getByTestId('edit-profile-link');
        super(page, editProfileButton);
        this.editProfileButton = editProfileButton;
        this.editProfileButton = page.getByTestId('edit-profile-link');
        this.activeCoursesCard = page.getByTestId('summary-card').filter({hasText: 'Courses active'});
        this.assignmentDueCard = page.getByTestId('summary-card').filter({hasText: 'Assignments due'});
        this.averageProgressCard = page.getByTestId('summary-card').filter({hasText: 'Average progress'});       

    }

    public async clickEditProfileButton(): Promise<void>{
        await this.editProfileButton.click();
    }

    public async isActiveCourseCardVisible(): Promise<boolean>{
        return await this.activeCoursesCard.isVisible();
    }

    public async isAssignmentDueCardVisible(): Promise<boolean>{
        return await this.assignmentDueCard.isVisible();
    }

    public async isAverageProgressCardVisible(): Promise<boolean>{
        return await this.averageProgressCard.isVisible();
    }

}