interface LoginCredentials {
  username: string;
  password: string;
}

interface User {
  id: string;
  username: string;
  name: string;
  role: string;
}

interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}

export type {LoginCredentials, User, AuthResponse};
