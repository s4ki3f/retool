export interface User {
  id: string;
  username: string;
  email?: string;
  isAuthenticated: boolean;
}

export interface DashboardItem {
  id: string;
  title: string;
  description: string;
  value: number | string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface DashboardProps {
  isPublicView?: boolean;
}

export interface RetoolComponentProps {
  // Retool-specific props
  model?: any;
  updateModel?: (newModel: any) => void;
  height?: number;
  width?: number;
}