const { expect } = require("@playwright/test");
const { allure } = require("allure-playwright");

class CommonFunctions {
  constructor(page) {
    this.page = page;
  }

  /**
   * Wait for an element and click
   */
  async click(selector, timeout = 5000) {
    await allure.step(`Click on element: ${selector}`, async () => {
      await this.page.waitForSelector(selector, { state: "visible", timeout });
      await this.page.click(selector);
    });
  }

  /**
   * Wait for an element and type text
   */
  async type(selector, text, timeout = 5000) {
    await allure.step(`Type text into: ${selector}`, async () => {
      await this.page.waitForSelector(selector, { state: "visible", timeout });
      await this.page.fill(selector, text);
    });
  }

  /**
   * Get inner text of an element
   */
  async getText(selector, timeout = 5000) {
    return await allure.step(`Get text from: ${selector}`, async () => {
      await this.page.waitForSelector(selector, { state: "visible", timeout });
      return await this.page.textContent(selector);
    });
  }

  /**
   * Wait for the page title
   */
  async waitForTitle(expectedTitle, timeout = 5000) {
    await allure.step(`Wait for page title: "${expectedTitle}"`, async () => {
      await expect(this.page).toHaveTitle(expectedTitle, { timeout });
    });
  }

  /**
   * Navigate to a given URL
   */
  async navigateTo(url) {
    await allure.step(`Navigate to: ${url}`, async () => {
      await this.page.goto(url);
    });
  }
}

module.exports = CommonFunctions;
