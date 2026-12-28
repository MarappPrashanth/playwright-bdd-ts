import { Page } from "playwright";
import LoginPageLocators from "../locators/loginPageLocators.json" with { type: "json" };
import basePage from "@repo/core/basePage";

export default class loginPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async goToPage() {
    //
    await this.click(LoginPageLocators.btngetstarted, true);
    //await this.enter(LoginPageLocators.loginlink,"hello");
    //await this.click(LoginPageLocators.loginlink);
  }

  async loginUsername() {
    await this.click(LoginPageLocators.txtSearch);
  }
}
