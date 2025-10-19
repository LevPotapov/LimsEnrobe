import {useColorScheme} from 'react-native';
import useThemeStore from '../store/themeStore';

const useTheme = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const store = useThemeStore();

  return {
    ...store,
    isDarkMode: isDarkMode ?? store.isDarkMode,
  };
};

export default useTheme;
