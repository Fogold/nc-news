import axios from "axios";

export const getArticleData = () => {
  return axios
    .get("https://news-site-database-seed.onrender.com/api/articles")
    .then(({ data }) => {
      console.log(data);
      return data.articles;
    });
};
