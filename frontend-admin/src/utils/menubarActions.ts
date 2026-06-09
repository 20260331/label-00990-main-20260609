/**
 * Menubar 操作按钮通用处理函数
 * 提供统一的操作按钮功能实现
 */

import { ElMessage, ElMessageBox } from 'element-plus';
import { logger } from './logger';

/**
 * 导出数据
 */
export const handleExport = (dataName = '数据') => {
  logger.info('Export action triggered', { dataName });
  // 导出功能由各个视图组件自行实现，这里不再显示提示消息
};

/**
 * 刷新数据
 */
export const handleRefresh = (refreshCallback?: () => void) => {
  logger.info('Refresh action triggered');

  // 如果有回调函数，执行它
  if (refreshCallback) {
    refreshCallback();
  }

  // 模拟刷新过程
  setTimeout(() => {
    logger.info('Refresh completed');
  }, 1000);
};

/**
 * 图表切换
 */
export const handleChartSwitch = (switchCallback?: () => void) => {
  logger.info('Chart switch action triggered');

  if (switchCallback) {
    switchCallback();
  } else {
    ElMessage.info('切换图表视图');
  }
};

/**
 * 筛选
 */
export const handleFilter = (filterCallback?: () => void) => {
  logger.info('Filter action triggered');

  if (filterCallback) {
    filterCallback();
  }
};

/**
 * 时间筛选
 */
export const handleDateFilter = (dateFilterCallback?: () => void) => {
  logger.info('Date filter action triggered');

  if (dateFilterCallback) {
    dateFilterCallback();
  } else {
    ElMessage.info('打开时间筛选');
  }
};

/**
 * 排名
 */
export const handleRank = (rankCallback?: () => void) => {
  logger.info('Rank action triggered');

  if (rankCallback) {
    rankCallback();
  } else {
    ElMessage.info('查看排名');
  }
};

/**
 * 搜索
 */
export const handleSearch = (searchCallback?: () => void) => {
  logger.info('Search action triggered');

  if (searchCallback) {
    searchCallback();
  } else {
    ElMessage.info('打开搜索');
  }
};

/**
 * 设置事件监听器
 */
export const setupMenubarListeners = (
  actions: string[],
  handlers: Record<string, () => void>
) => {
  const listeners: Array<{ event: string; handler: () => void }> = [];

  actions.forEach(action => {
    const eventName = `menubar:${action}`;
    const handler = handlers[action] || (() => {
      logger.warn('No handler for action', { action });
    });

    const eventHandler = () => {
      logger.debug('Menubar event received', { eventName, action });
      handler();
    };

    window.addEventListener(eventName, eventHandler);
    listeners.push({ event: eventName, handler: eventHandler });
  });

  return () => {
    // 清理函数
    listeners.forEach(({ event, handler }) => {
      window.removeEventListener(event, handler);
    });
  };
};
