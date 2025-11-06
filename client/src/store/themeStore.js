import { create } from 'zustand';

/**
 * Theme Store
 * Manages dark/light theme state
 */
const useThemeStore = create((set) => ({
  // State - check system preference or default to light
  isDarkMode: typeof window !== 'undefined' 
    ? localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
    : false,

  // Actions
  toggleTheme: () =>
    set((state) => {
      const newMode = !state.isDarkMode;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      
      // Update document class for Tailwind
      if (newMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      return { isDarkMode: newMode };
    }),

  setTheme: (isDark) =>
    set(() => {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      
      // Update document class for Tailwind
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      return { isDarkMode: isDark };
    }),
}));

export default useThemeStore;
