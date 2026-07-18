import {Locator, Page} from "@playwright/test";
import { WebActions } from "../functions/WebActions";

export class AbstractPage {
    protected page: Page;
    protected locatorElement: Locator | null;
    protected webActions: WebActions;

    constructor(page: Page, locatorElement?: Locator | null ){ {
        this.page = page;
        this.locatorElement = locatorElement ?? null;
        this.webActions = new WebActions(page);
}  
    
    }
    
    async init(): Promise<this> {
    await this.page.waitForLoadState('load', {
      timeout: 30 * 1000,
    });

    if (this.locatorElement) {
      await this.webActions.waitForElementVisibility(this.locatorElement);
    }

    return this;
  }

}