import { Page } from '@playwright/test';
import ELEMENTS from './homepageElements';

class Homepage {

    async fillOutSearchInput(searchTerm: string, page: Page) {
        await page.locator(ELEMENTS.searchInput).fill(searchTerm);
        await page.locator(ELEMENTS.searchButton).click();
    }
}

export default Homepage;