import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { theme } from "./components/header/Header";

const div = document.querySelector(".theme-color");

div.style.backgroundColor = theme.color === "light" ? "white" : "rgb(7, 7, 7)";
div.style.color = theme.color === "light" ? "black" : "white";

ReactDOM.createRoot(document.getElementById("content")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
