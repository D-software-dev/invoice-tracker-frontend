import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import NavBar from "../../common/NavBar";
import { useContext } from "react";
import ThemeContext from "../../../utils/contexts/themes";

// const THEMES = ["system", "light", "dark"];
// const THEMES = ["light", "dark"];

const MainLayout = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="main-layout" data-theme={theme}>
      {/* <NavBar theme={theme} cycleTheme={cycleTheme} /> */}
      <NavBar />
      <Outlet context={theme} />
    </div>
  );
};

export default MainLayout;
