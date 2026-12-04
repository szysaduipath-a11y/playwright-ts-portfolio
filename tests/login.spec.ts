import { test, expect } from "../fixtures/pomFixtures";
import { USERS } from "../test-data/testData";

test.describe("SauceDemo - Login", () => {
  
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });
  test("should login successfully with valid credentials", async ({ page, loginPage }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("should display error for locked out user", async ({ loginPage }) => {
    await loginPage.login(USERS.lockedOut.username, USERS.standard.password);
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  test("should reject login with invalid password", async ({ loginPage }) => {
    await loginPage.login(USERS.standard.username, USERS.invalidPassword.password);
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });
});
