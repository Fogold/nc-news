import { BrowserRouter, Route, Routes } from "react-router";
import { useState, useEffect } from "react";
import { getArticleData, patchVotesOnArticle } from "./api.js";

import Home from "./Home.jsx";
import Article from "./Article.jsx";
import User from "./User.jsx";

function Body() {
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

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home articleData={articleData} changeVotes={changeVotes} />}
        />
        <Route
          path="/articles/:id"
          element={<Article changeVotes={changeVotes} />}
        />
        <Route path="/users/:username" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Body;
