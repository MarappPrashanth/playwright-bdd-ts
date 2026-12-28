import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import type { Logger } from "./logger";

export interface TestResult {
  name: string;
  status: "passed" | "failed" | "skipped";
  durationMs?: number;
  metadata?: Record<string, unknown>;
  error?: string;
}

export interface Reporter {
  report(result: TestResult): void | Promise<void>;
  flush(): void | Promise<void>;
}

export class JsonReporter implements Reporter {
  private readonly results: TestResult[] = [];

  constructor(private readonly outputFile: string) {}

  report(result: TestResult): void {
    this.results.push(result);
  }

  async flush(): Promise<void> {
    await mkdir(dirname(this.outputFile), { recursive: true });
    await writeFile(
      this.outputFile,
      JSON.stringify({ results: this.results }, null, 2),
      "utf8",
    );
  }
}

export class ConsoleReporter implements Reporter {
  constructor(private readonly logger: Logger) {}

  report(result: TestResult): void {
    const metadata = {
      status: result.status,
      durationMs: result.durationMs,
      ...result.metadata,
    };
    if (result.status === "failed") {
      this.logger.error(result.name, { ...metadata, error: result.error });
    } else {
      this.logger.info(result.name, metadata);
    }
  }

  flush(): void {}
}
