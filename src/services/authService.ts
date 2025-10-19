import {LoginCredentials, AuthResponse} from '../types/auth';
import usersData from '../modules/auth/data/users.json';

const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = usersData.users.find(
      u =>
        u.username === credentials.username &&
        u.password === credentials.password,
    );

    if (user) {
      const {password, ...userWithoutPassword} = user;
      return {
        success: true,
        user: userWithoutPassword,
        message: 'Connexion réussie',
      };
    } else {
      return {success: false, message: 'Identifiants invalides'};
    }
  } catch {
    return {
      success: false,
      message: 'Échec de la connexion. Veuillez réessayer.',
    };
  }
};

const logout = async (): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 500));
};

export const authService = {login, logout};
