/**
 * 日志系统
 * 提供统一的日志记录功能，支持不同级别的日志输出
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  NONE = 4
}

class Logger {
  private level: LogLevel = LogLevel.INFO;
  private logs: Array<{ level: LogLevel; message: string; data?: any; timestamp: Date }> = [];
  private maxLogs = 100; // 最多保存100条日志

  /**
   * 设置日志级别
   */
  setLevel(level: LogLevel) {
    this.level = level;
  }

  /**
   * 获取日志级别
   */
  getLevel(): LogLevel {
    return this.level;
  }

  /**
   * 获取所有日志
   */
  getLogs(): Array<{ level: LogLevel; message: string; data?: any; timestamp: Date }> {
    return [...this.logs];
  }

  /**
   * 清空日志
   */
  clearLogs() {
    this.logs = [];
  }

  /**
   * 添加日志
   */
  private addLog(level: LogLevel, message: string, data?: any) {
    const logEntry = {
      level,
      message,
      data,
      timestamp: new Date()
    };

    // 保存日志（限制数量）
    this.logs.push(logEntry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // 根据日志级别输出
    if (level >= this.level) {
      const prefix = `[${LogLevel[level]}] [${logEntry.timestamp.toISOString()}]`;

      switch (level) {
        case LogLevel.DEBUG:
          console.debug(prefix, message, data || '');
          break;
        case LogLevel.INFO:
          console.info(prefix, message, data || '');
          break;
        case LogLevel.WARN:
          console.warn(prefix, message, data || '');
          break;
        case LogLevel.ERROR:
          console.error(prefix, message, data || '');
          break;
      }
    }
  }

  /**
   * Debug 日志
   */
  debug(message: string, data?: any) {
    this.addLog(LogLevel.DEBUG, message, data);
  }

  /**
   * Info 日志
   */
  info(message: string, data?: any) {
    this.addLog(LogLevel.INFO, message, data);
  }

  /**
   * Warn 日志
   */
  warn(message: string, data?: any) {
    this.addLog(LogLevel.WARN, message, data);
  }

  /**
   * Error 日志
   */
  error(message: string, data?: any) {
    this.addLog(LogLevel.ERROR, message, data);
  }
}

// 导出单例
export const logger = new Logger();

// 开发环境默认使用 DEBUG 级别，生产环境使用 WARN 级别
if (import.meta.env.DEV) {
  logger.setLevel(LogLevel.DEBUG);
} else {
  logger.setLevel(LogLevel.WARN);
}
