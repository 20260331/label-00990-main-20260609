// 路由组件加载辅助函数
// 确保动态导入失败时有降级处理

import { logger } from './logger';
import { errorHandler, ErrorType } from './errorHandler';

// 跟踪路由加载状态，避免在成功加载后显示错误
const routeLoadStatus = new Map<string, { loading: boolean; error: Error | null }>();

export const loadView = (view: string) => {
  return () => {
    // 标记开始加载
    routeLoadStatus.set(view, { loading: true, error: null });
    
    return import(/* @vite-ignore */ `@/views/${view}`)
      .then((module) => {
        // 加载成功，清除错误状态
        routeLoadStatus.set(view, { loading: false, error: null });
        logger.debug(`View loaded successfully: ${view}`);
        return module;
      })
      .catch((error) => {
        // 加载失败，记录错误状态
        routeLoadStatus.set(view, { loading: false, error });
        logger.error(`Failed to load view: ${view}`, error);
        
        // 只在真正失败时显示错误提示
        errorHandler.handleError({
          type: ErrorType.ROUTE,
          message: `页面 ${view} 加载失败，请刷新页面重试`,
          details: { view },
          originalError: error instanceof Error ? error : undefined
        });
        
        // 返回一个错误组件作为降级
        return {
          template: '<div style="padding: 20px; text-align: center; color: #f56c6c;">页面加载失败，请刷新重试</div>'
        };
      });
  };
};

/**
 * 检查路由加载状态
 */
export const getRouteLoadStatus = (view: string) => {
  return routeLoadStatus.get(view) || { loading: false, error: null };
};

/**
 * 清除路由加载状态（用于测试或重置）
 */
export const clearRouteLoadStatus = (view?: string) => {
  if (view) {
    routeLoadStatus.delete(view);
  } else {
    routeLoadStatus.clear();
  }
};
