import { defineStore } from 'pinia';
import { useAppStore } from './appStore';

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
      localStorage.removeItem('user_basic_info');
      localStorage.removeItem('user_notification_settings');

      const appStore = useAppStore();
      appStore.resetState();
    }
  }
});
