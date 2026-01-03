import Container from "../../components/container/Container";
import "./main-page.css";

function MainPage() {
  return (
    <main>
      <div className="border"></div>
      <Container>
        <div className="main-banner">
          <h1 className="Banner title">Winner among the winners...</h1>

          <a href="/details">Подробности тут!</a>
        </div>
      </Container>
    </main>
  );
}

export default MainPage;
