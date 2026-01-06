import Border from "../../components/border/Border";
import Container from "../../components/container/Container";
import "./main-page.css";

function MainPage() {
  return (
    <main>
      <Border />
      <Container>
        <div className="main-banner">
          <div>
            <h2 className="banner-title">Winner among the winners...</h2>

            <a href="/details">Подробности тут!</a>
          </div>
          <img src="/images/Steve.png" alt="Steve from Minecraft" />
        </div>
        <div className="news-section">
          <div>"Coming soon"</div>
        </div>
        <div className="cards-section">
          {/* Cards will be here, coming soon... */}
        </div>
      </Container>
    </main>
  );
}
// Soon i will finish this page :)
export default MainPage;
