import profileImage from "../../../assets/profile.png";
import "./NavBar.css";

const NavBar = () => {
  return (
    <div className="navBar">
      <div className="logo">
        <svg
          width="40"
          height="38"
          viewBox="0 0 40 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.6942 0L20 18.7078L29.3058 4.74611e-08C35.6645 3.34856 40 10.0219 40 17.7078C40 28.7535 31.0457 37.7078 20 37.7078C8.9543 37.7078 0 28.7535 0 17.7078C0 10.0219 4.33546 3.34856 10.6942 0Z"
            fill="white"
          />
        </svg>
      </div>
      <div className="flush-down">
        <button className="theme-toggle">
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.91783 0C2.20609 0 0 2.20652 0 4.91826C0 7.63 2.20609 9.83652 4.91783 9.83652C7.62913 9.83652 9.83565 7.63043 9.83565 4.91826C9.83565 2.20609 7.62913 0 4.91783 0Z"
              fill="#858BB2"
            />
          </svg>
        </button>
        <div className="profile-wrapper">
          <img src={profileImage} alt="User Profile" />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
