import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";   // ✅ fixed path

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const style = {
    background: theme === "light" ? "#f5f5f5" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px"
  };

  return (
    <div style={style}>
      <h2>Current Theme: {theme}</h2>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
