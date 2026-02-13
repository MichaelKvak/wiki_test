import { test, expect } from '../fixtures/auth.fixture';

const WIKI_USERNAME = process.env.WIKI_USERNAME!;
const WIKI_PASSWORD = process.env.WIKI_PASSWORD!;
const TARGET_LANGUAGE = process.env.TARGET_LANGUAGE || 'uk';
const DEFAULT_LANGUAGE = process.env.DEFAULT_LANGUAGE || 'en';

test.describe('Wikipedia Interface Language Switching', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.login(WIKI_USERNAME, WIKI_PASSWORD);
  });

  test.afterEach(async ({ preferencesPage }) => {
    // Restore the default language after each test
    await preferencesPage.goto();
    await preferencesPage.selectLanguage(DEFAULT_LANGUAGE);
    await preferencesPage.save();
  });

  test('should change interface language in Preferences → User profile → Internationalisation', async ({
    page,
    preferencesPage,
  }) => {
    // Step 1: Navigate to Preferences page
    await preferencesPage.goto();

    // Step 2: Verify Internationalisation section is present
    await expect(page.locator('select[name="wplanguage"]')).toBeAttached();

    // Step 3: Verify current language before change
    const initialLanguage = await preferencesPage.getSelectedLanguage();
    expect(initialLanguage).toBe(DEFAULT_LANGUAGE);

    // Step 4: Select a new language in Internationalisation section
    await preferencesPage.selectLanguage(TARGET_LANGUAGE);

    // Step 5: Verify the dropdown value changed
    const selectedLanguage = await preferencesPage.getSelectedLanguage();
    expect(selectedLanguage).toBe(TARGET_LANGUAGE);

    // Step 6: Save preferences
    await preferencesPage.save();

    // Step 7: Verify the interface language has changed
    await preferencesPage.goto();

    const savedLanguage = await preferencesPage.getSelectedLanguage();
    expect(savedLanguage).toBe(TARGET_LANGUAGE);

  });
});
