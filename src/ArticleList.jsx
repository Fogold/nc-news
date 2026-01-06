import { useState, useEffect } from "react";
import { getArticleData } from "./api.js";
import ArticleSlate from "./ArticleSlate.jsx";

function ArticleList() {
  const [articleData, setArticleData] = useState([]);

  function getArticles() {
    return getArticleData().then((data) => {
      setArticleData(data);
    });
  }

  useEffect(() => {
    getArticles();
  }, []);

  return articleData.length > 0 ? (
    <ul>
      {articleData.map((article) => (
        <ArticleSlate article={article} />
      ))}
    </ul>
  ) : (
    <div>Loading...</div>
  );
}

export default ArticleList;
