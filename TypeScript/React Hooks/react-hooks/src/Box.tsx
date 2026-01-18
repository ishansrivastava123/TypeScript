import { useContext } from "react";
import { ThemeContext } from "./AppUseContext";

export default function Box() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div style={{ 
            height: "calc(100dvh)",
            backgroundColor: theme === "light" ? "#eee" : "#444",
            color: theme === "light" ? "#444" : "#eee",
            margin: "-16px",
            padding: "100px"
        }}>
            <p>
                Change Theme
            </p>
            <button onClick={toggleTheme}>
                Switch to {theme === "light" ? "Dark Mode 🌙" : "Light Mode ☀️"}
            </button>
        </div>
    )
}