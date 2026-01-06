import { Routes, Route } from "react-router-dom";
import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";
import MainPage from "./pages/main/MainPage.jsx";
import News from "./pages/news/News.jsx";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/news" element={<News />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
