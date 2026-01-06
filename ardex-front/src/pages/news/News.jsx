import { useState, useEffect, useMemo } from "react";
import Fuse from "fuse.js";
import { getNews } from "../../api/api";
import "./news.css";
import Border from "../../components/border/Border";
import Container from "../../components/container/Container";

function News() {
  const [news, setNews] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const categories = [
    "all",
    "Minecraft",
    "CS:GO",
    "Fortnite",
    "Half-Life2",
    "Roblox",
  ];

  const countOfActiveFilters = activeFilter === "all" ? 0 : 1;

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getNews(activeFilter).then((data) => {
      if (isMounted) {
        setNews(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [activeFilter]);

  const fuse = useMemo(() => {
    return new Fuse(news, {
      keys: ["title"],
      threshold: 0.3,
      ignoreLocation: true,
    });
  }, [news]);

  const filteredNews = search
    ? fuse.search(search).map((result) => result.item)
    : news;

  return (
    <section className="news-container">
      <Border />
      <Container>
        <form className="form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            placeholder="Enter please..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>

        <div className="filter-choosers">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chooser-btn ${
                activeFilter === cat ? "active" : ""
              }`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="filter-info">
          <p className="filter-main-p">
            Filters{" "}
            {countOfActiveFilters > 0 ? `(${countOfActiveFilters})` : ""}
          </p>
          <div className="filter-bar">
            <p>
              Current Category: <strong>{activeFilter}</strong>
            </p>
          </div>
        </div>

        <div className="news-grid">
          {loading ? (
            <div className="loader">Loading, please wait...</div>
          ) : filteredNews.length > 0 ? (
            filteredNews.map((item) => (
              <article key={item.id} className="news-card">
                <div className="card-content">
                  <span className="category-tag">{item.game}</span>
                  <h3>{item.title}</h3>
                  <p>{item.date}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="no-results">No news found.</div>
          )}
        </div>
      </Container>
    </section>
  );
}

export default News;
