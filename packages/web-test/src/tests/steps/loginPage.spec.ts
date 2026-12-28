import { Given, When, Then } from "@cucumber/cucumber";
import { test, expect } from "@playwright/test";
import { getPage } from "../../helper/Hooks/cucumberHooks.spec";
import LoginPage from "../pages/loginPage";
import { logger } from "@repo/core/logger";

let loginPage: LoginPage;

Given("I have a precondition", async function () {
  loginPage = new LoginPage(getPage());
  await loginPage.goToPage();
  //expect
  logger.info("I have a precondition");
});

When("I perform an action", async function () {
  loginPage = new LoginPage(getPage());
  await loginPage.loginUsername();
  logger.info("I perform an action");
});

Then("I should see the expected outcome", async function () {
  logger.info("I should see the expected outcome");
});
