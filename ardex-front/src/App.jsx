import { Routes, Route } from "react-router-dom";
import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";
import MainPage from "./pages/main/MainPage.jsx";
import News from "./pages/news/News.jsx";
import BuyServices from "./pages/buy-services/BuyServices.jsx";
import { useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`app ${theme}`}>
      <Header theme={theme} setTheme={setTheme} />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/news" element={<News />} />
        <Route path="/buy-services" element={<BuyServices />} />
      </Routes>
      <Footer />
    </div>
  );
}
export default App;
