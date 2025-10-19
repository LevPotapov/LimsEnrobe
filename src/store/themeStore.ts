import {create} from 'zustand';
import globalStyles from '../styles/global.scss';
import colors from '../styles/colors.scss';

type ThemeStore = {
  globalStyles: typeof globalStyles;
  colors: typeof colors;
  isDarkMode: boolean;
  setDarkMode: (isDark: boolean) => void;
};

const useThemeStore = create<ThemeStore>(set => ({
  globalStyles: globalStyles,
  colors: colors,
  isDarkMode: false,
  setDarkMode: (isDark: boolean) => set({isDarkMode: isDark}),
}));

export default useThemeStore;
