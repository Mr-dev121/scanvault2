import { useEffect, useState } from "react";

const STORAGE_KEY = "scan-vault-theme";

function readStoredTheme() {
  if (typeof window === "undefined") return "dark";

  try {
    return window.localStorage.getItem(STORAGE_KEY) || "dark";
  } catch (error) {
    return "dark";
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("light-mode", theme === "light");

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* Storage can be blocked by browser privacy settings. */
    }
  }, [theme]);

  const toggle = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="theme-toggle"
    >
      {theme === "dark" ? (
        <i className="bi bi-sun-fill" aria-hidden="true" />
      ) : (
        <i className="bi bi-moon-fill" aria-hidden="true" />
      )}
    </button>
  );
}
