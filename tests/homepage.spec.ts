import { test, expect } from '@playwright/test';
import Homepage from '../support/page/homepage/homepage';
import ELEMENTS from '../support/page/homepage/homepageElements';

test.describe('Homepage', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/seleniumPractise/#/');
    })

    test('Should homepage displays the logo image', async ({ page }) => {
        await expect(page.locator(ELEMENTS.logoImage)).toBeVisible();
    })

    test('Should the filter brings the correct products', async ({ page }) => {
        const homepage = new Homepage();
        await homepage.fillOutSearchInput('cauli', page);
        await expect(page.locator(ELEMENTS.productNameLabel).first()).toHaveText('Cauliflower - 1 Kg');
    })


})
