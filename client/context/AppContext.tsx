import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";

interface AppState {
  theme: Theme;
  toggleTheme: () => void;
  toast: (message: string) => void;
  message: string | null;
  allRead: boolean;
  markAllRead: () => void;
}

const AppContext = createContext<AppState>(null);

export const useApp = () => useContext(AppContext);

export const NOT_DESIGNED = "This screen isn't part of the current designs yet.";

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );
  const [message, setMessage] = useState<string | null>(null);
  const [allRead, setAllRead] = useState(false);
  const timer = useRef<number>();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("payvora-theme", next);
      return next;
    });
  }, []);

  const toast = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(null), 2800);
  }, []);

  const markAllRead = useCallback(() => setAllRead(true), []);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, toast, message, allRead, markAllRead }}>
      {children}
    </AppContext.Provider>
  );
}
