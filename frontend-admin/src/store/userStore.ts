import { defineStore } from 'pinia';
import { useAppStore } from './appStore';
import router from '@/router';
import { clearRouteLoadStatus } from '@/utils/route-loader';

export interface UserState {
  token: string | null;
  userName: string;
  roles: string[];
}

// 从 localStorage 读取初始状态
const getStoredToken = (): string | null => {
  return localStorage.getItem('token') || null;
};

const getStoredUserName = (): string => {
  return localStorage.getItem('userName') || '';
};

const getStoredRoles = (): string[] => {
  const rolesStr = localStorage.getItem('roles');
  return rolesStr ? JSON.parse(rolesStr) : [];
};

// 需要清理的用户相关 localStorage key 列表
const USER_STORAGE_KEYS = [
  'token',
  'userName',
  'roles',
  'sidebarCollapse',
  'activeMenu',
  'userCollapsed',
  'user_basic_info',
  'user_notification_settings'
];

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: getStoredToken(),
    userName: getStoredUserName(),
    roles: getStoredRoles()
  }),
  actions: {
    setToken(token: string) {
      this.token = token;
      if (token) {
        localStorage.setItem('token', token);
      } else {
        localStorage.removeItem('token');
      }
    },
    setUserName(userName: string) {
      this.userName = userName;
      if (userName) {
        localStorage.setItem('userName', userName);
      } else {
        localStorage.removeItem('userName');
      }
    },
    setRoles(roles: string[]) {
      this.roles = roles;
      if (roles && roles.length > 0) {
        localStorage.setItem('roles', JSON.stringify(roles));
      } else {
        localStorage.removeItem('roles');
      }
    },
    logout() {
      this.token = null;
      this.roles = [];
      this.userName = '';
      
      // 清理所有用户相关的 localStorage
      USER_STORAGE_KEYS.forEach(key => {
        localStorage.removeItem(key);
      });
      
      // 清理应用状态
      const appStore = useAppStore();
      appStore.resetState();
      
      // 移除动态添加的路由
      if (router.hasRoute('Layout')) {
        router.removeRoute('Layout');
      }
      
      // 清理路由加载状态缓存
      clearRouteLoadStatus();
    }
  }
});
