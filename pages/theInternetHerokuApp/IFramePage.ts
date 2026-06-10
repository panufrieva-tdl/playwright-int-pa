import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";

export class IFramePage extends BasePage{
    // Locators
    readonly editor: Locator;
    readonly popupButton: Locator;
    

    constructor(page: Page) {
        super(page);
        this.editor = page.frameLocator('#mce_0_ifr').locator('#tinymce')
        this.popupButton = page.locator(".tox-notification__dismiss")
    }

    // Methods

    async goto() {
        await this.page.goto('/iframe');
    }

    async closePopUp(){
        if (await this.popupButton.isVisible().catch(() => false)){
            await this.popupButton.click();
        }
    }

    async typeInEditor(text: string){
        await this.page.evaluate((value) =>{
            const iframe = document.querySelector('#mce_0_ifr') as HTMLIFrameElement;
            const body = iframe.contentDocument.querySelector('#tinymce');

    if (body) {
      body.textContent = value;
    }
  }, text);
        
    }

    async assertText(expected: string){
        await expect(this.editor).toContainText(expected);
    }
}
