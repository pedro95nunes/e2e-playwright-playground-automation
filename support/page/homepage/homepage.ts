import type { Page, Locator } from '@playwright/test';
import ELEMENTS from './homepageElements';

export class Homepage {
    private readonly logoImage: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;
    private readonly productNameLabel: Locator;
    private readonly filterMessageLabel: Locator;

    constructor(public readonly page: Page) {
        this.searchInput = page.locator(ELEMENTS.searchInput);
        this.searchButton = page.locator(ELEMENTS.searchButton);
        this.logoImage = page.locator(ELEMENTS.logoImage);
        this.productNameLabel = page.locator(ELEMENTS.productNameLabel);
        this.filterMessageLabel = page.locator(ELEMENTS.filterMessageLabel);
    }

    async goTo(){
        await this.page.goto('/seleniumPractise/#/');
    }

    async fillOutSearchInput(searchTerm: string) {
        await this.searchInput.fill(searchTerm);
        await this.searchButton.click();
    }
}



