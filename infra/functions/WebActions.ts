import{Locator, Page} from '@playwright/test';

export class WebActions {

    readonly page: Page;

    constructor(page: Page){
        this.page = page;
    }

   async click(locator: Locator): Promise<void> {
        await this.waitForElementVisibility(locator);
        await locator.scrollIntoViewIfNeeded();

    try {
      await locator.click({ trial: true });

      const clickable = await this.isElementClickable(locator, 30000);
      if (!clickable) {
        throw new Error('locator is not enabled');
      }
      console.log('Clicking on the element ', locator);

    //   ReportLogger.logAndReturn('Clicking on the element ', locator);
      await locator.click();
    } catch (error) {
      throw new Error(`Element is not clickable: ${locator} — ${error}`);
    }

    }

    async waitForElementVisibility(locator: Locator , timeout: number = 30000): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout });
    }

    private async isElementClickable(locator: Locator, timeout: number): Promise<boolean> {
    try {
      await locator.scrollIntoViewIfNeeded();
      return locator.isEnabled({ timeout });
    } catch {
        console.log(`Element ${locator} is not clickable`);
    //   ReportLogger.log(`Element ${locator} is not clickable`);
      return false;
    }
  }

  async typeOnElement(locator: Locator, textToType: string): Promise<void> {
    await this.typeOnElementWithOption(locator, textToType, false);
  }

  async type(locator: Locator, text: string): Promise<void> {
    // ReportLogger.logAndReturn('Typing on the element ', locator);
    await this.waitForElementVisibility(locator);
    await locator.fill(text);
  }

  async typeOnElementWithOption(locator: Locator, textToType: string, typeSequentially: boolean): Promise<void> {
    await this.waitForElementVisibility(locator);
    if (typeSequentially) {
      await locator.pressSequentially(textToType);
    } else {
      await locator.fill(textToType);
    }
  }

  async isElementVisible(locator: Locator, timeout?: number ): Promise<boolean> {
    try {
        await this.waitForElementVisibility(locator, timeout);
        const count = await locator.count();
        return count > 1
            ? await locator.nth(0).isVisible()
            : await locator.isVisible();
      
    } catch {
      return false;
    }
  }



}