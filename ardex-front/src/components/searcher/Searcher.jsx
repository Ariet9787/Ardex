import { useState, useEffect, useMemo } from "react";
import Fuse from "fuse.js";
import Border from "../border/Border";
import Container from "../container/Container";
import "./searcher.css";

function Searcher({
  fetchData, // функция получения данных
  categories, // массив категорий
  searchKeys, // поля для Fuse
  renderItem, // как рендерить карточку
  defaultCategory = "all",
}) {
  const [items, setItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState(defaultCategory);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const countOfActiveFilters = activeFilter === "all" ? 0 : 1;

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchData(activeFilter).then((data) => {
      if (isMounted) {
        setItems(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [activeFilter, fetchData]);

  const fuse = useMemo(() => {
    return new Fuse(items, {
      keys: searchKeys,
      threshold: 0.2,
      ignoreLocation: true,
    });
  }, [items, searchKeys]);

  const filteredItems = search
    ? fuse.search(search).map((r) => r.item)
    : items || [];

  return (
    <section className="news-container">
      <Border />
      <Container>
        <form className="form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            placeholder="Search..."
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
              onClick={() => {
                setActiveFilter(cat);
                setSearch("");
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filter-info">
          <p className="filter-main-p">
            Filters {countOfActiveFilters > 0 && `(${countOfActiveFilters})`}
          </p>
          <p>
            Current Category: <strong>{activeFilter}</strong>
          </p>
        </div>

        <div className="news-grid">
          {loading ? (
            <div className="loader">Loading...</div>
          ) : filteredItems.length > 0 ? (
            filteredItems.map(renderItem)
          ) : (
            <div className="no-results">
              No results{search && ` for "${search}"`}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export default Searcher;
