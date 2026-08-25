import { test, expect } from '@playwright/test';
import ELEMENTS from '../support/page/homepage/homepageElements';

test.describe('Homepage', () => {
    test.only('has logo image', async ({ page }) => {
        await page.goto('/seleniumPractise');
        await expect(page.locator(ELEMENTS.logoImage)).toBeVisible();
    })

})
