import { defineStore } from 'pinia';
import router from '@/router';
import { useAppStore } from '@/store/appStore';
import { clearRouteLoadStatus } from '@/utils/route-loader';

export interface UserState {
  token: string | null;
  userName: string;
  roles: string[];
}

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

const layoutRouteName = 'Layout';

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
      localStorage.removeItem('token');
      localStorage.removeItem('userName');
      localStorage.removeItem('roles');

      const appStore = useAppStore();
      appStore.resetState();

      if (router.hasRoute(layoutRouteName)) {
        router.removeRoute(layoutRouteName);
      }

      clearRouteLoadStatus();
    }
  }
});
