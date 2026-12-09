import { useContext } from "react";
import ThemeContext from "../../utils/contexts/themes";
import { Link } from "react-router-dom";
import "./index.css";

const Home = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="main-layout home" data-theme={theme}>
      <div className="container">
        <h1>Invoicing Application</h1>
        <Link to={`/invoices`}>See Dashboard</Link>
      </div>
    </div>
  );
};

export default Home;
