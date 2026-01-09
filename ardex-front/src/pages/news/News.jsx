import Searcher from "../../components/searcher/Searcher";
import { getNews } from "../../api/api";
import "./news.css";

function News() {
  const categories = [
    "all",
    "Minecraft",
    "CS:GO",
    "Fortnite",
    "Half-Life2",
    "Roblox",
  ];

  return (
    <Searcher
      fetchData={getNews}
      categories={categories}
      searchKeys={["title", "game"]}
      renderItem={(item) => (
        <article key={item.id} className="news-card">
          <div className="card-content">
            <span className="category-tag">{item.game}</span>
            <h3>{item.title}</h3>
            <div className="dater">
              <p>{item.date}</p>
            </div>
          </div>
        </article>
      )}
    />
  );
}

export default News;
