import { Router } from 'vue-router';
import { getActivePinia } from 'pinia';
import { asyncRoutes } from './routes';
import { errorHandler, ErrorType } from '@/utils/errorHandler';
import { logger } from '@/utils/logger';

const filterPermissionRoutes = (routes: any[], roles: string[]) => {
  const result: any[] = [];
  routes.forEach((route: any) => {
    const tempRoute = { ...route };
    // If route has roles, check permission
    if (tempRoute.meta && tempRoute.meta.roles) {
      if (roles.some(role => tempRoute.meta.roles.includes(role))) {
        if (tempRoute.children) {
          tempRoute.children = filterPermissionRoutes(tempRoute.children, roles);
        }
        result.push(tempRoute);
      }
    } else {
        // If no roles defined, assume access or check children
        if (tempRoute.children) {
            tempRoute.children = filterPermissionRoutes(tempRoute.children, roles);
        }
        result.push(tempRoute);
    }
  });
  return result;
};

export const setupRouteGuard = (router: Router) => {
  router.beforeEach(async (to, from, next) => {
    try {
      // Ensure Pinia is initialized before accessing stores
      const pinia = getActivePinia();
      if (!pinia) {
        logger.warn('Pinia not initialized, skipping route guard');
        errorHandler.handleError({
          type: ErrorType.UNKNOWN,
          message: '系统初始化失败，请刷新页面重试',
          details: { path: to.path }
        }, false);
        next();
        return;
      }

      // Import stores inside the guard callback to avoid initialization issues
      const { useAppStore } = await import('@/store/appStore');
      const { useUserStore } = await import('@/store/userStore');

      const appStore = useAppStore();
      const userStore = useUserStore();
      const token = userStore.token;

      logger.debug('Route guard triggered', { from: from.path, to: to.path, hasToken: !!token });

      // 未登录时，如果是404页面，允许访问
      if (!token) {
        if (appStore.permissionRoutes.length > 0 || router.hasRoute('Layout')) {
          userStore.logout();
        }
        if (to.name === 'NotFound') {
          logger.debug('404 page accessed (not authenticated)', { path: to.path });
          next();
          return;
        }
        if (to.path !== '/login') {
          logger.info('User not authenticated, redirecting to login', { targetPath: to.path });
          next('/login');
          return;
        }
        // 如果已经在登录页，直接允许访问
        next();
        return;
      }

      // 已登录用户访问登录页，重定向到首页
      if (to.path === '/login') {
        logger.info('Authenticated user accessing login page, redirecting to home');
        next('/product-ability');
        return;
      }

      // 初始化权限路由
      if (token && appStore.permissionRoutes.length === 0) {
        try {
          logger.info('Initializing permission routes', { roles: userStore.roles });

          // Filter routes based on roles
          const filteredRoutes = filterPermissionRoutes(asyncRoutes, userStore.roles);

          if (filteredRoutes.length === 0) {
            logger.warn('No routes available for user roles', { roles: userStore.roles });
            errorHandler.handleError({
              type: ErrorType.PERMISSION,
              message: '您当前没有可访问的页面，请联系管理员分配权限',
              details: { roles: userStore.roles }
            });
            userStore.logout();
            next('/login');
            return;
          }

          const layoutRoute = filteredRoutes[0];

          // Collect all menu routes (children of Layout)
          const menuRoutes: any[] = [];
          const collectMenuRoutes = (routes: any[]) => {
            routes.forEach(route => {
              if (route.meta && !route.meta.hidden && route.meta.title) {
                menuRoutes.push(route);
              }
              if (route.children) {
                collectMenuRoutes(route.children);
              }
            });
          };

          if (layoutRoute.children) {
            collectMenuRoutes(layoutRoute.children);
            // Store menu items for sidebar
            appStore.setPermissionRoutes(menuRoutes.filter(r => r.meta && r.meta.icon));
            logger.info('Permission routes initialized', {
              totalRoutes: menuRoutes.length,
              menuRoutes: menuRoutes.length
            });
          }

          // Add the layout route with all its children
          router.addRoute(layoutRoute);
          logger.debug('Layout route added to router');

          // Wait for routes to be fully registered
          await new Promise(resolve => setTimeout(resolve, 250));

          // Redirect to the target route after routes are added
          if (to.path === '/') {
            // Root path redirects to product-ability if logged in
            logger.info('Root path redirecting to product-ability');
            next('/product-ability');
          } else {
            // For other paths, navigate directly
            logger.debug('Navigating to target path', { path: to.path });
            next({ path: to.path, replace: true });
          }
        } catch (error) {
          logger.error('Failed to load routes', error);
          errorHandler.handleError({
            type: ErrorType.ROUTE,
            message: '路由加载失败，请刷新页面重试',
            details: { path: to.path },
            originalError: error instanceof Error ? error : undefined
          });
          // Fallback: redirect to login if route loading fails
          userStore.logout();
          next('/login');
        }
      } else if (token) {
        // 如果是404页面，直接允许访问
        if (to.name === 'NotFound') {
          logger.debug('404 page accessed', { path: to.path });
          next();
          return;
        }
        
        // Update active menu
        appStore.setActiveMenu(to.path);
        logger.debug('Active menu updated', { path: to.path });
        next();
      } else {
        // 未登录时，如果是404页面，允许访问
        if (to.name === 'NotFound') {
          logger.debug('404 page accessed (not authenticated)', { path: to.path });
          next();
          return;
        }
        next();
      }
    } catch (error) {
      logger.error('Unexpected error in route guard', error);
      errorHandler.handleError({
        type: ErrorType.UNKNOWN,
        message: '路由守卫发生错误，请刷新页面重试',
        details: { from: from.path, to: to.path },
        originalError: error instanceof Error ? error : undefined
      });
      next('/login');
    }
  });

  // 路由错误处理
  // 使用防抖机制，避免在路由成功加载后仍然显示错误
  let routeErrorTimer: ReturnType<typeof setTimeout> | null = null;
  const pendingRouteErrors = new Map<string, Error>();
  
  router.onError((error) => {
    logger.error('Router error', error);
    
    // 延迟显示错误，给路由加载成功的机会
    if (routeErrorTimer) {
      clearTimeout(routeErrorTimer);
    }
    
    const errorId = Date.now().toString();
    pendingRouteErrors.set(errorId, error instanceof Error ? error : new Error(String(error)));
    
    routeErrorTimer = setTimeout(() => {
      // 检查是否还有待处理的错误
      if (pendingRouteErrors.size > 0) {
        const latestError = Array.from(pendingRouteErrors.values()).pop();
        if (latestError) {
          errorHandler.handleError({
            type: ErrorType.ROUTE,
            message: '页面加载失败，请刷新页面重试',
            originalError: latestError instanceof Error ? latestError : undefined
          });
        }
        pendingRouteErrors.clear();
      }
      routeErrorTimer = null;
    }, 500); // 延迟 500ms，给路由加载成功的机会
  });
  
  // 路由加载成功时清除待处理的错误
  router.afterEach((to) => {
    // 路由成功加载后，清除该路由相关的待处理错误
    if (pendingRouteErrors.size > 0) {
      logger.debug('Route loaded successfully, clearing pending errors', { path: to.path });
      pendingRouteErrors.clear();
      if (routeErrorTimer) {
        clearTimeout(routeErrorTimer);
        routeErrorTimer = null;
      }
    }
  });
};
