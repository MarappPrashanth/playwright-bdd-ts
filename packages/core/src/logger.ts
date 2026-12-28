export type LogLevel = "debug" | "info" | "warn" | "error";

export interface Logger {
  debug(message: string, metadata?: Record<string, unknown>): void;
  info(message: string, metadata?: Record<string, unknown>): void;
  warn(message: string, metadata?: Record<string, unknown>): void;
  error(message: string, metadata?: Record<string, unknown>): void;
}

export class ConsoleLogger implements Logger {
  constructor(private readonly scope = "test") {}

  debug(message: string, metadata?: Record<string, unknown>): void {
    console.debug(this.format("debug", message, metadata));
  }

  info(message: string, metadata?: Record<string, unknown>): void {
    console.info(this.format("info", message, metadata));
  }

  warn(message: string, metadata?: Record<string, unknown>): void {
    console.warn(this.format("warn", message, metadata));
  }

  error(message: string, metadata?: Record<string, unknown>): void {
    console.error(this.format("error", message, metadata));
  }

  private format(
    level: LogLevel,
    message: string,
    metadata?: Record<string, unknown>,
  ): string {
    const suffix = metadata === undefined ? "" : ` ${JSON.stringify(metadata)}`;
    return `[${level.toUpperCase()}] [${this.scope}] ${message}${suffix}`;
  }
}

export const logger = new ConsoleLogger();
