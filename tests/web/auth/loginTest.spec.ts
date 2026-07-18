import {test, expect} from '@playwright/test';
import LoginPage from '../../../infra/pages/LoginPage';
import StudentDashboardPage from '../../../infra/pages/StudentDashboardPage';
import AdminDashboardPage from '../../../infra/pages/AdminDashboardPage';

test.describe( 'Login test scenarios', () => {

    const loginPageUrl = "file:///C:/Users/Acer/playwright/playwright-day-4/student-portal-pom-practice-main/index.html";
    // const loginPageUrl = "file:///C:/Users/Acer/playwright/playwright-day-4/student-portal-pom-practice-main/index.html"

    test('Student success login', async ({page})=> {

        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage(loginPageUrl);
        await loginPage.init();    
        await loginPage.enterEmail("student@example.com");
        await loginPage.enterPassword("password123");
        
        const StudentDashboardPage = await loginPage.clickLoginButton() as StudentDashboardPage;
        await StudentDashboardPage.init();

        await expect(await StudentDashboardPage.isActiveCourseCardVisible()).toBeTruthy();
        await expect(await StudentDashboardPage.isAssignmentDueCardVisible()).toBeTruthy();
        await expect(await StudentDashboardPage.isAverageProgressCardVisible()).toBeTruthy();
    });

    test('Admin success login', async ({page})=> {

        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage(loginPageUrl);
        await loginPage.init();    
        await loginPage.enterEmail("admin@example.com");
        await loginPage.enterPassword("admin123");
        
        const AdminDashboardPage = await loginPage.clickLoginButton() as AdminDashboardPage;
        await AdminDashboardPage.init();
   
        await expect(await AdminDashboardPage.isTotalUsersCardVisible()).toBeTruthy();
        await expect(await AdminDashboardPage.isPublishedCoursesCardVisible()).toBeTruthy();
        await expect(await AdminDashboardPage.isOpenTicketsVisible()).toBeTruthy();
    });

});