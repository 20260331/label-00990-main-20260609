import { defineStore } from 'pinia';
import { markRaw } from 'vue';
import { RouteRecordRaw } from 'vue-router';

export interface AppState {
  sidebarCollapse: boolean;
  activeMenu: string;
  permissionRoutes: RouteRecordRaw[];
  isMobile: boolean;
  userCollapsed: boolean; // 用户手动折叠状态
}

const getStoredSidebarCollapse = (): boolean => {
  const stored = localStorage.getItem('sidebarCollapse');
  return stored ? JSON.parse(stored) : false;
};

const getStoredActiveMenu = (): string => {
  return localStorage.getItem('activeMenu') || '/product-ability';
};

const getStoredUserCollapsed = (): boolean => {
  const stored = localStorage.getItem('userCollapsed');
  return stored ? JSON.parse(stored) : false;
};

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    sidebarCollapse: getStoredSidebarCollapse(),
    activeMenu: getStoredActiveMenu(),
    permissionRoutes: [],
    isMobile: false,
    userCollapsed: getStoredUserCollapsed() // 记录用户是否手动折叠
  }),
  actions: {
    toggleSidebarCollapse() {
      this.sidebarCollapse = !this.sidebarCollapse;
      // 记录用户手动操作的折叠状态
      this.userCollapsed = this.sidebarCollapse;
      localStorage.setItem('sidebarCollapse', JSON.stringify(this.sidebarCollapse));
      localStorage.setItem('userCollapsed', JSON.stringify(this.userCollapsed));
    },
    setActiveMenu(path: string) {
      this.activeMenu = path;
      localStorage.setItem('activeMenu', path);
    },
    setPermissionRoutes(routes: RouteRecordRaw[]) {
      // 处理路由中的图标组件，使用 markRaw 避免响应式转换
      const processedRoutes = routes.map(route => {
        const processedRoute = { ...route };
        if (processedRoute.meta?.icon) {
          processedRoute.meta = {
            ...processedRoute.meta,
            icon: markRaw(processedRoute.meta.icon)
          };
        }
        // 递归处理子路由
        if (processedRoute.children) {
          processedRoute.children = processedRoute.children.map(child => {
            const processedChild = { ...child };
            if (processedChild.meta?.icon) {
              processedChild.meta = {
                ...processedChild.meta,
                icon: markRaw(processedChild.meta.icon)
              };
            }
            return processedChild;
          });
        }
        return processedRoute;
      });
      this.permissionRoutes = processedRoutes;
    },
    setIsMobile(isMobile: boolean) {
      this.isMobile = isMobile;

      if (isMobile) {
        // 进入移动端模式：只有当用户没有手动折叠时，才自动折叠
        if (!this.userCollapsed) {
          this.sidebarCollapse = true;
          localStorage.setItem('sidebarCollapse', JSON.stringify(this.sidebarCollapse));
        }
      } else {
        // 进入桌面端模式：恢复用户之前的折叠状态
        this.sidebarCollapse = this.userCollapsed;
        localStorage.setItem('sidebarCollapse', JSON.stringify(this.sidebarCollapse));
      }
    },
    resetState() {
      this.sidebarCollapse = false;
      this.activeMenu = '/product-ability';
      this.permissionRoutes = [];
      this.isMobile = false;
      this.userCollapsed = false;
      localStorage.removeItem('sidebarCollapse');
      localStorage.removeItem('activeMenu');
      localStorage.removeItem('userCollapsed');
    }
  }
});
