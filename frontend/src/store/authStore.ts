import { create } from 'zustand';
import { apiClient } from '../api/axios';
import { AuthState, DiscordUser } from '../types/auth';

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true, // 初始狀態設為 true，等待首次檢查

  // 1. 檢查是否已登入
  checkAuth: async () => {
    try {
      // 這裡指定 axios 回傳的資料型別為 DiscordUser
      const response = await apiClient.get<DiscordUser>('/api/auth/me');
      set({ isAuthenticated: true, user: response.data, isLoading: false });
    } catch (error) {
      // 若回傳 401 或是網路錯誤，代表未登入
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },

  // 2. 登入：導向 Spring Boot OAuth2 端點
  login: () => {
    window.location.href = 'http://localhost:8080/oauth2/authorization/discord';
  },

  // 3. 登出
  logout: async () => {
    try {
      await apiClient.post('/api/auth/logout');
      set({ isAuthenticated: false, user: null });
      window.location.href = 'http://localhost:5173';
    } catch (error) {
      console.error("登出失敗", error);
    }
  }
}));