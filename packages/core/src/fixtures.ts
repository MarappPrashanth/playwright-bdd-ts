import type { Browser, BrowserContext, LaunchOptions, Page } from "playwright";
import { chromium, firefox, webkit } from "playwright";

export interface BrowserFixtureOptions {
  browserName?: "chrome" | "edge" | "firefox" | "webkit";
  launchOptions: LaunchOptions;
  contextOptions?: Parameters<Browser["newContext"]>[0];
}

export class BrowserFixture {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;

  constructor(private readonly options: BrowserFixtureOptions) {}

  async setup(): Promise<Page> {
    this.browser = await this.launch();
    this.context = await this.browser.newContext(this.options.contextOptions);
    this.page = await this.context.newPage();
    return this.page;
  }

  async teardown(): Promise<void> {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
    this.page = undefined;
    this.context = undefined;
    this.browser = undefined;
  }

  private launch(): Promise<Browser> {
    switch (this.options.browserName ?? "chrome") {
      case "firefox":
        return firefox.launch(this.options.launchOptions);
      case "webkit":
        return webkit.launch(this.options.launchOptions);
      case "edge":
        return chromium.launch(this.options.launchOptions);
      case "chrome":
        return chromium.launch(this.options.launchOptions);
    }
  }
}
