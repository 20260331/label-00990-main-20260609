import { defineStore } from 'pinia';
import { markRaw } from 'vue';
import router from '@/router';
import { RouteRecordRaw } from 'vue-router';

export interface AppState {
  sidebarCollapse: boolean;
  activeMenu: string;
  permissionRoutes: RouteRecordRaw[];
  isMobile: boolean;
  userCollapsed: boolean;
  dynamicRouteAdded: boolean;
}

const getInitialState = (): AppState => ({
  sidebarCollapse: false,
  activeMenu: '/product-ability',
  permissionRoutes: [],
  isMobile: false,
  userCollapsed: false,
  dynamicRouteAdded: false
});

export const useAppStore = defineStore('app', {
  state: (): AppState => getInitialState(),
  actions: {
    toggleSidebarCollapse() {
      this.sidebarCollapse = !this.sidebarCollapse;
      this.userCollapsed = this.sidebarCollapse;
    },
    setActiveMenu(path: string) {
      this.activeMenu = path;
    },
    setPermissionRoutes(routes: RouteRecordRaw[]) {
      const processedRoutes = routes.map(route => {
        const processedRoute = { ...route };
        if (processedRoute.meta?.icon) {
          processedRoute.meta = {
            ...processedRoute.meta,
            icon: markRaw(processedRoute.meta.icon)
          };
        }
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
        if (!this.userCollapsed) {
          this.sidebarCollapse = true;
        }
      } else {
        this.sidebarCollapse = this.userCollapsed;
      }
    },
    setDynamicRouteAdded(added: boolean) {
      this.dynamicRouteAdded = added;
    },
    resetState() {
      if (this.dynamicRouteAdded && router.hasRoute('DynamicLayout')) {
        router.removeRoute('DynamicLayout');
      }

      const initialState = getInitialState();
      this.sidebarCollapse = initialState.sidebarCollapse;
      this.activeMenu = initialState.activeMenu;
      this.permissionRoutes = initialState.permissionRoutes;
      this.isMobile = initialState.isMobile;
      this.userCollapsed = initialState.userCollapsed;
      this.dynamicRouteAdded = initialState.dynamicRouteAdded;
    }
  }
});
