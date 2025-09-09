const { test, expect } = require("@playwright/test");
const Register = require("../pages/Register");

test("Register and verify next page title", async ({ page }) => {
  const registerPage = new Register(page);

  await registerPage.navigate();
  await registerPage.login("myUser", "myPass", "myPass");

  // ✅ Wait for title to confirm navigation
  await registerPage.waitForTitle("Reg2");
  const title = await page.title();
  expect(title).toBe("Reg2");
});
