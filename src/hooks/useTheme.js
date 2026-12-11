import { useEffect, useState } from 'react';

const storageKey = 'portfolio-theme';

function readSavedTheme() {
  try {
    const value = localStorage.getItem(storageKey);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1b1b1f' : '#ffffff';
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      if (!readSavedTheme()) setTheme(media.matches ? 'dark' : 'light');
    };
    const syncTabs = (event) => {
      if (event.key === storageKey || event.key === null) {
        setTheme(readSavedTheme() || (media.matches ? 'dark' : 'light'));
      }
    };
    media.addEventListener('change', followSystem);
    window.addEventListener('storage', syncTabs);
    return () => {
      media.removeEventListener('change', followSystem);
      window.removeEventListener('storage', syncTabs);
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try { localStorage.setItem(storageKey, nextTheme); } catch { /* The toggle still works without storage. */ }
  }

  return { theme, toggleTheme };
}
