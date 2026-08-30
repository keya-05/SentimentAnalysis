// src/logger/LoggerFile.ts

import { LoggerBase, LogLevel } from './LoggerBase';
import fs from 'fs';
import path from 'path';

export class LoggerFile extends LoggerBase {
  private logFilePath: string;

  constructor(logDir: string = 'logs', logFileName: string = 'app.log', level?: LogLevel) {
    super(level);

    // Build absolute path
    const fullLogDir = path.resolve(logDir);
    if (!fs.existsSync(fullLogDir)) {
      fs.mkdirSync(fullLogDir, { recursive: true });
    }

    this.logFilePath = path.join(fullLogDir, logFileName);
  }

  public logMsg(level: LogLevel, message: string): void {
    const formatted = this.format(level, message);

    // Log to console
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

    // Log to file
    fs.appendFileSync(this.logFilePath, formatted + '\n', 'utf-8');
  }
}
