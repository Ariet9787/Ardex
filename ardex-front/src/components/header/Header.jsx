import Logo from "../Logo/Logo.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./header.css";

export default function Header({ theme, setTheme }) {
  const [isOpened, setIsOpened] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const profileStatus = "Profile";

  const toggleServices = () => setIsOpened((o) => !o);
  const toggleSettings = () => setIsClicked((c) => !c);

  return (
    <header>
      <Logo />

      <ul className="main-nav">
        <li>
          <Link to="/news">News</Link>
        </li>
        <li>{profileStatus}</li>

        <li className="services-li" onClick={toggleServices}>
          Services
          <span className={isOpened ? "arrow-opened" : "arrow-closed"}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
          <ul className={`inside-ul ${isOpened ? "isopened" : ""}`}>
            <li>
              <Link to="/buy-services">Buy game services</Link>
            </li>
          </ul>
        </li>
        <li onClick={toggleSettings}>
          <img
            className="setting-icon"
            src="/icons/settings-svgrepo-com.svg"
            alt=""
          />
        </li>
        <ul>
          <li onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            Theme: {theme}
          </li>
          <li></li>
        </ul>
      </ul>
    </header>
  );
}
// export const theme = { color };

export const theme = { color: "light" };
