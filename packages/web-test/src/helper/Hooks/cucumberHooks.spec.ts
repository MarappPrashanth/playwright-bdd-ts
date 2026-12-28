import {
  Before,
  After,
  setDefaultTimeout,
  BeforeAll,
  AfterAll,
} from "@cucumber/cucumber";

import type { Page } from "playwright";

import {
  loadEnv,
  chromeBrowserOptions,
  firefoxBrowserOptions,
  edgeBrowserOptions,
  browserContextOptions,
} from "@repo/core/config";
import { BrowserFixture } from "@repo/core/fixtures";
import { ConsoleLogger } from "@repo/core/logger";
import { JsonReporter, ConsoleReporter } from "@repo/core/reporting";

setDefaultTimeout(1000 * 60 * 2);

let page: Page;
const logger = new ConsoleLogger("web-test");
const reporter = new JsonReporter("./test-results/results.json");
const consoleReporter = new ConsoleReporter(logger);
let fixture: BrowserFixture;

BeforeAll(async function () {
  loadEnv();
});

Before(async function () {
  const browserName = process.env.BROWSER as
    "chrome" | "edge" | "firefox" | "webkit";
  const launchOptions =
    browserName === "firefox"
      ? firefoxBrowserOptions
      : browserName === "edge"
        ? edgeBrowserOptions
        : chromeBrowserOptions;

  fixture = new BrowserFixture({
    browserName,
    launchOptions,
    contextOptions: browserContextOptions,
  });
  page = await fixture.setup();
  await page.goto(process.env.BASE_URL as string);
});

After(async function ({ pickle, result }) {
  const status =
    result?.status === "PASSED"
      ? "passed"
      : result?.status === "FAILED"
        ? "failed"
        : "skipped";
  const testResult = {
    name: pickle.name,
    status,
    durationMs: result?.duration
      ? result.duration.seconds * 1000 +
        Math.round(result.duration.nanos / 1_000_000)
      : undefined,
    error: result?.message,
  } as const;
  await reporter.report(testResult);
  await consoleReporter.report(testResult);
  await fixture.teardown();
});

AfterAll(async function () {
  await reporter.flush();
});
export function getPage(): Page {
  return page;
}
