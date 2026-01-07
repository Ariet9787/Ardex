import Searcher from "../../components/searcher/Searcher";
import { getBuyServices } from "../../api/api";

function BuyServices() {
  const categories = ["all", "Minecraft", "CS:GO", "Fortnite", "Roblox"];

  return (
    <Searcher
      fetchData={getBuyServices}
      categories={categories}
      searchKeys={["title", "description"]}
      renderItem={(service) => (
        <article key={service.id} className="service-card">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <p>
            <strong>{service.price}$</strong>
          </p>
          <span className="category-tag">{service.category}</span>
        </article>
      )}
    />
  );
}

export default BuyServices;
