import Logo from "../Logo/Logo.jsx";
import { useState } from "react";
import "./header.css";

export default function Header() {
  const [isOpened, setIsOpened] = useState(false);
  const profileStatus = "Profile";

  const toggleServices = () => setIsOpened((o) => !o);

  return (
    <header>
      <Logo />

      <ul className="main-nav">
        <li>News</li>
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
            <li>Buy games</li>
            <li>Buy game services</li>
            <li>Sell game services</li>
          </ul>
        </li>
        <li>
          <img src="./assets/icons/settings-svgrepo-com.svg" alt="" />
        </li>
      </ul>
    </header>
  );
}
