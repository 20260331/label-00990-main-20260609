import { createRouter, createWebHistory } from 'vue-router';
import { constantRoutes } from './routes';

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  // 添加错误处理
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

// 注意：路由错误处理已在 guard.ts 中统一处理
// 这里不再重复处理，避免重复显示错误提示

export default router;
