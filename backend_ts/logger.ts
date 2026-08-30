import fs from 'fs';
import path from 'path';

type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

class Logger {
  private logToFile: boolean;
  private logFilePath: string;

  constructor(logToFile = false, logFileName = 'app.log') {
    this.logToFile = logToFile;
    this.logFilePath = path.join(__dirname, logFileName);
  }

  private getTimestamp(): string {
    return new Date().toISOString();
  }

  private format(level: LogLevel, message: string): string {
    return `[${level}] ${this.getTimestamp()} - ${message}`;
  }

  private write(level: LogLevel, message: string) {
    const formatted = this.format(level, message);

    // Output to console
    switch (level) {
      case 'INFO':
        console.log(formatted);
        break;
      case 'WARN':
        console.warn(formatted);
        break;
      case 'ERROR':
        console.error(formatted);
        break;
      case 'DEBUG':
        if (process.env.DEBUG === 'true') {
          console.debug(formatted);
        }
        break;
    }

    // Optionally also log to file
    if (this.logToFile) {
      fs.appendFileSync(this.logFilePath, formatted + '\n', 'utf8');
    }
  }

  info(msg: string) { this.write('INFO', msg); }
  warn(msg: string) { this.write('WARN', msg); }
  error(msg: string) { this.write('ERROR', msg); }
  debug(msg: string) { this.write('DEBUG', msg); }
}

export const logger = new Logger(true); // true = also write to file
