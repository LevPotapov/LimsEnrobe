import useUserStore from '../store/userStore';
import {authService} from '../services/authService';
import {LoginCredentials} from '../types/auth';

const useAuth = () => {
  const {user, isLoading, error, setUser, setLoading, setError, clearUser} =
    useUserStore();

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);

    try {
      const response = await authService.login(credentials);

      if (response.success && response.user) {
        setUser(response.user);
        return {success: true};
      } else {
        setError(response.message || 'Login failed');
        return {success: false, message: response.message};
      }
    } catch (err) {
      const errorMessage = 'An unexpected error occurred';
      setError(errorMessage);
      return {success: false, message: errorMessage};
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
      clearUser();
    } catch (err) {
      setError('Logout failed');
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    isLoading,
    error,
    login,
    logout,
    isAuthenticated: !!user,
  };
};

export default useAuth;
