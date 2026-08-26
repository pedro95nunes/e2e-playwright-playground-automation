import { test, expect } from '../support/fixtures/homepageFixture';
import  ELEMENTS  from '../support/page/homepage/homepageElements';
test.describe('Homepage', () => {

    test.beforeEach(async ({ Homepage }) => {
        await Homepage.goTo();
    })

    test('Should homepage displays the logo image', async ({ page }) => {
        await expect(page.locator(ELEMENTS.logoImage)).toBeVisible();
    })

    test('Should the filter brings the correct products', async ({ Homepage, page }) => {
        await Homepage.fillOutSearchInput('cauli');
        await expect(page.locator(ELEMENTS.productNameLabel).first()).toHaveText('Cauliflower - 1 Kg');
    })

    test('Should the filter returns no products', async ({ Homepage, page }) => {
        await Homepage.fillOutSearchInput('--3213.,');
        await expect(page.locator(ELEMENTS.filterMessageLabel)).toHaveText('Sorry, no products matched your search!');

    })


})
