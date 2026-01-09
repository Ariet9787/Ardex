import { useEffect, useState } from "react";
import "./Searcher.css";

function Searcher({ fetchData, categories, searchKeys, renderItem }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData()
      .then(setItems)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [fetchData]);

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === "all" ||
      item.game?.toLowerCase() === activeCategory.toLowerCase();

    const matchesSearch =
      search.trim() === "" ||
      searchKeys.some((key) =>
        String(item[key] || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="searcher">
      {/* Поиск */}
      <input
        className="searcher-input"
        placeholder="Search news..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Категории */}
      <div className="searcher-categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Контент */}
      <div className="searcher-grid">
        {loading && <div className="status">Loading...</div>}
        {!loading && filteredItems.length === 0 && (
          <div className="status">No results</div>
        )}
        {!loading && filteredItems.map(renderItem)}
      </div>
    </section>
  );
}

export default Searcher;
