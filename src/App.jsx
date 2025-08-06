import React, { useEffect, useState } from "react";
import "./App.css";
import DashboardTable from "./Components/DashboardTable";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="App">
      <div style={{ textAlign: "right", marginBottom: "10px" }}>
        <button onClick={toggleTheme} className="export-button">
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>

      <h1 className="dashboard-title">AG Grid Dashboard</h1>
      <DashboardTable theme={theme} />
    </div>
  );
}

export default App;
