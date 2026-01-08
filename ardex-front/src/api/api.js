import data from "./data.json"; // Импортируем весь объект из JSON

// Добавляем параметр category в скобки!
export const getNews = async (category = "all") => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Берем массив новостей из ключа newsData
      const articles = data.newsData;

      if (category === "all") {
        resolve(articles);
      } else {
        // В вашем JSON поле называется "game", а не "category"
        const filtered = articles.filter((item) => item.game === category);
        resolve(filtered);
      }
    }, 800);
  });
};
export const getBuyServices = async (category = "all") => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const services = data.servicesData || [];

      if (category === "all") {
        resolve(services);
      } else {
        resolve(services.filter((item) => item.category === category));
      }
    }, 800);
  });
};
