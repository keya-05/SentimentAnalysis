// src/logger/index.ts

import { LoggerFile } from './LoggerFile';
import { LogLevel } from './LoggerBase';

// Read from .env or use defaults
const logDir = process.env.LOG_DIR || 'logs';
const logFile = process.env.LOG_FILE || 'app.log';
const logLevel: LogLevel = (process.env.LOG_LEVEL as LogLevel) || 'INFO';

export const logger = new LoggerFile(logDir, logFile, logLevel);
