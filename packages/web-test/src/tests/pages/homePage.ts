import basePage from "@repo/core/basePage";
import { Page } from "playwright";

export default class homePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
}
