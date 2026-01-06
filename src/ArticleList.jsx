import { useState, useEffect } from "react";
import { getArticleData, patchVotesOnArticle } from "./api.js";
import ArticleSlate from "./ArticleSlate.jsx";

function ArticleList() {
  const [articleData, setArticleData] = useState([]);

  function getArticles() {
    return getArticleData().then((data) => {
      setArticleData(data);
    });
  }

  function changeVotes(increment, id) {
    setArticleData(
      articleData.map((post) => {
        const newPost = { ...post };
        newPost.reactions = { ...post.reactions };
        if (newPost.article_id === id) newPost.votes += increment;
        return newPost;
      })
    );
    patchVotesOnArticle(increment, id);
  }

  useEffect(() => {
    getArticles();
  }, []);

  return articleData.length > 0 ? (
    <ul>
      {articleData.map((article) => (
        <ArticleSlate
          key={article.article_id}
          article={article}
          changeVotes={changeVotes}
        />
      ))}
    </ul>
  ) : (
    <div>Loading...</div>
  );
}

export default ArticleList;
