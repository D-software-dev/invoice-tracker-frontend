import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import NavBar from "../../common/NavBar";
import { useState } from "react";

// const THEMES = ["system", "light", "dark"];
const THEMES = ["light", "dark"];

const MainLayout = () => {
  const [theme, setTheme] = useState(
    window.matchMedia("(prefers-color-scheme: dark)") ? "dark" : "light",
  );

  const cycleTheme = () => {
    const nextIndex = (THEMES.indexOf(theme) + 1) % THEMES.length;
    setTheme(THEMES[nextIndex]);
  };
  return (
    <div className="main-layout" data-theme={theme}>
      <NavBar theme={theme} cycleTheme={cycleTheme} />
      <Outlet context={theme} />
    </div>
  );
};

export default MainLayout;
