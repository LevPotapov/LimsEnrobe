import useUserStore from '../store/userStore';
import {authService} from '../services/authService';
import {LoginCredentials} from '../types/auth';

import useOrderStore from '../store/orderStore';
import usePreviewStore from '../store/previewStore';

import useArchiveBoxStore from '../modules/Sample/store/archiveBoxStore';
import useMasticBoxStore from '../modules/Sample/store/masticBoxStore';
import useGranulateBoxStore from '../modules/Sample/store/granulateBoxStore';

import useMasticSwitchStore from '../modules/Sample/store/masticSwitchStore';
import useGranulateSwitchStore from '../modules/Sample/store/granulateSwitchStore';

const useAuth = () => {
  const {user, isLoading, error, setUser, setLoading, setError, clearUser} =
    useUserStore();

  const resetAppStores = () => {
    try {
      useOrderStore.getState().clear();
    } catch {}
    try {
      usePreviewStore.getState().clear();
    } catch {}
    try {
      useArchiveBoxStore.getState().reset();
    } catch {}
    try {
      useMasticBoxStore.getState().reset();
    } catch {}
    try {
      useGranulateBoxStore.getState().reset();
    } catch {}
    try {
      useMasticSwitchStore.getState().clear();
    } catch {}
    try {
      useGranulateSwitchStore.getState().clear();
    } catch {}
  };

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
      resetAppStores();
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
