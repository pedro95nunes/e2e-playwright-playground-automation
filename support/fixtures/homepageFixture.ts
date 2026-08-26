import { test as base} from '@playwright/test';
import { Homepage } from '../page/homepage/homepage';

type HomepageFixtures = {
    Homepage: Homepage;
}

export const test = base.extend<HomepageFixtures>({
    Homepage: async ({ page }, use) => {
        const homepage = new Homepage(page);
        await homepage.goTo();
        await use(homepage);
    }
});

export { expect } from '@playwright/test';
