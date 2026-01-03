import "./logo.css";
import { useState } from "react";

function Logo() {
  // <-- Компонент начинается
  // ✅ ВСЁ ВНУТРИ КОМПОНЕНТА
  const [ishovered, setIsHovered] = useState(false);

  function handleMouseEnter() {
    setIsHovered(!ishovered);
  }
  function handleMouseLeave() {
    setIsHovered(false);
  }
  return (
    <h1
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={ishovered ? "hovered" : ""}
    >
      <span className={ishovered ? "Ahovered" : ""}>A</span>rdex
    </h1>
  );
} // <-- Компонент заканчивается

export default Logo;
