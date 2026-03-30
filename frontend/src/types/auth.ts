export interface DiscordUser {
  id: string;
  username: string;
  avatar: string | null;
  global_name: string | null;
  email?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: DiscordUser | null;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
  login: () => void;
  logout: () => Promise<void>;
}