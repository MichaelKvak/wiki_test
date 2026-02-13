import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PreferencesPage } from '../pages/PreferencesPage';

type Fixtures = {
  loginPage: LoginPage;
  preferencesPage: PreferencesPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  preferencesPage: async ({ page }, use) => {
    await use(new PreferencesPage(page));
  },
});

export { expect } from '@playwright/test';
