import { type Page, type Locator } from '@playwright/test';

export class PreferencesPage {
  readonly page: Page;
  readonly languageSelect: Locator;
  readonly saveButton: Locator;
  readonly successNotification: Locator;

  constructor(page: Page) {
    this.page = page;
    this.languageSelect = page.locator('select[name="wplanguage"]');
    this.saveButton = page.locator('#prefcontrol');
    this.successNotification = page.locator('.mw-notification-content');
  }

  async goto() {
    await this.page.goto('/wiki/Special:Preferences', { waitUntil: 'domcontentloaded' });
    await this.languageSelect.waitFor({ state: 'attached', timeout: 15_000 });
  }

  async selectLanguage(languageCode: string) {
    // Scroll to the visible OOUI widget wrapper (the native <select> is hidden by OOUI)
    await this.page.evaluate(() => {
      const wrapper = document.querySelector('select[name="wplanguage"]')
        ?.closest('.oo-ui-dropdownInputWidget, .oo-ui-widget, .mw-htmlform-field');
      if (wrapper) {
        wrapper.scrollIntoView({ block: 'center' });
      }
    });

    // The native <select> is hidden by OOUI widget, so we set value via JS and trigger change
    await this.page.evaluate(
      ({ selector, value }) => {
        const select = document.querySelector(selector) as HTMLSelectElement;
        select.value = value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      },
      { selector: 'select[name="wplanguage"]', value: languageCode },
    );
  }

  async getSelectedLanguage(): Promise<string> {
    return await this.page.evaluate(
      (selector) => (document.querySelector(selector) as HTMLSelectElement).value,
      'select[name="wplanguage"]',
    );
  }

  async save() {
    await this.saveButton.click();
    await this.successNotification.waitFor({ state: 'visible', timeout: 10_000 });
  }
}
