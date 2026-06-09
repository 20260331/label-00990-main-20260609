/**
 * 错误处理系统
 * 提供统一的错误处理和用户友好的错误提示
 */

import { ElMessage, ElNotification } from 'element-plus';
import { logger } from './logger';

export enum ErrorType {
  NETWORK = 'NETWORK',
  AUTH = 'AUTH',
  PERMISSION = 'PERMISSION',
  VALIDATION = 'VALIDATION',
  ROUTE = 'ROUTE',
  UNKNOWN = 'UNKNOWN'
}

export interface AppError {
  type: ErrorType;
  message: string;
  code?: string | number;
  details?: any;
  originalError?: Error;
}

class ErrorHandler {
  /**
   * 处理错误
   */
  handleError(error: AppError | Error | unknown, showNotification = true) {
    let appError: AppError;

    // 标准化错误对象
    if (error instanceof Error) {
      appError = {
        type: ErrorType.UNKNOWN,
        message: error.message || '发生未知错误',
        originalError: error
      };
    } else if (this.isAppError(error)) {
      appError = error;
    } else {
      appError = {
        type: ErrorType.UNKNOWN,
        message: '发生未知错误',
        details: error
      };
    }

    // 记录错误日志
    logger.error(`[${appError.type}] ${appError.message}`, {
      code: appError.code,
      details: appError.details,
      originalError: appError.originalError
    });

    // 显示用户友好的错误提示
    if (showNotification) {
      this.showErrorNotification(appError);
    }

    return appError;
  }

  /**
   * 判断是否为 AppError
   */
  private isAppError(error: any): error is AppError {
    return error && typeof error === 'object' && 'type' in error && 'message' in error;
  }

  /**
   * 显示错误通知
   */
  private showErrorNotification(error: AppError) {
    const title = this.getErrorTitle(error.type);
    const message = this.getErrorMessage(error);

    ElNotification({
      title,
      message,
      type: 'error',
      duration: 5000,
      showClose: true,
      position: 'top-right',
      offset: 80 // 距离顶部80px，避免遮挡header（header高度64px + 16px间距）
    });
  }

  /**
   * 获取错误标题
   */
  private getErrorTitle(type: ErrorType): string {
    const titles: Record<ErrorType, string> = {
      [ErrorType.NETWORK]: '网络错误',
      [ErrorType.AUTH]: '认证失败',
      [ErrorType.PERMISSION]: '权限不足',
      [ErrorType.VALIDATION]: '验证失败',
      [ErrorType.ROUTE]: '路由错误',
      [ErrorType.UNKNOWN]: '系统错误'
    };
    return titles[type] || '错误';
  }

  /**
   * 获取错误消息
   */
  private getErrorMessage(error: AppError): string {
    // 如果有自定义消息，直接使用
    if (error.message) {
      return error.message;
    }

    // 根据错误类型返回默认消息
    const messages: Record<ErrorType, string> = {
      [ErrorType.NETWORK]: '网络连接失败，请检查网络设置后重试',
      [ErrorType.AUTH]: '登录已过期，请重新登录',
      [ErrorType.PERMISSION]: '您没有权限访问此功能',
      [ErrorType.VALIDATION]: '输入数据验证失败，请检查后重试',
      [ErrorType.ROUTE]: '页面路由错误，正在跳转到首页',
      [ErrorType.UNKNOWN]: '系统发生错误，请稍后重试或联系管理员'
    };

    return messages[error.type] || messages[ErrorType.UNKNOWN];
  }

  /**
   * 创建网络错误
   */
  createNetworkError(message?: string, details?: any): AppError {
    return {
      type: ErrorType.NETWORK,
      message: message || '网络请求失败',
      details
    };
  }

  /**
   * 创建认证错误
   */
  createAuthError(message?: string, details?: any): AppError {
    return {
      type: ErrorType.AUTH,
      message: message || '认证失败，请重新登录',
      details
    };
  }

  /**
   * 创建权限错误
   */
  createPermissionError(message?: string, details?: any): AppError {
    return {
      type: ErrorType.PERMISSION,
      message: message || '您没有权限执行此操作',
      details
    };
  }

  /**
   * 创建验证错误
   */
  createValidationError(message: string, details?: any): AppError {
    return {
      type: ErrorType.VALIDATION,
      message,
      details
    };
  }

  /**
   * 创建路由错误
   */
  createRouteError(message?: string, details?: any): AppError {
    return {
      type: ErrorType.ROUTE,
      message: message || '路由加载失败',
      details
    };
  }
}

// 导出单例
export const errorHandler = new ErrorHandler();

// 全局错误处理
export const setupGlobalErrorHandler = () => {
  // 捕获未处理的 Promise 错误
  window.addEventListener('unhandledrejection', (event) => {
    errorHandler.handleError({
      type: ErrorType.UNKNOWN,
      message: '未处理的异步错误',
      details: event.reason
    });
    event.preventDefault();
  });

  // 捕获全局错误
  window.addEventListener('error', (event) => {
    errorHandler.handleError({
      type: ErrorType.UNKNOWN,
      message: event.message || '发生未知错误',
      details: {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      },
      originalError: event.error
    });
  });
};
