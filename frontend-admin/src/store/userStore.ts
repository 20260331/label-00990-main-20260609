import { defineStore } from 'pinia';
import { useAppStore } from './appStore';
import router from '@/router';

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
      // 同步清理 localStorage 中的会话数据
      localStorage.removeItem('token');
      localStorage.removeItem('userName');
      localStorage.removeItem('roles');
      localStorage.removeItem('user_basic_info');
      localStorage.removeItem('user_notification_settings');
      // 清理应用会话数据（菜单等内存中的数据）
      const appStore = useAppStore();
      appStore.resetState();
      // 移除上一会话动态注册的 Layout 权限路由，避免不同角色登录时残留可访问路由
      if (router.hasRoute('Layout')) {
        router.removeRoute('Layout');
      }
    }
  }
});
