import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import NavBar from "../../common/NavBar";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <NavBar />
      <Outlet />
    </div>
  );
};

export default MainLayout;
