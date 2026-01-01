import Container from "./components/container/Container.jsx";
import MainPage from "./pages/main/mainPage";
import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <Container>
        <MainPage />
      </Container>
      <Footer />
    </>
  );
}

export default App;
