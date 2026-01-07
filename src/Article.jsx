import { useParams } from "react-router";
import { useState, useEffect } from "react";

import { getArticleByIdData } from "./api.js";

import Img from "./Img.jsx";
import ArticleInfo from "./ArticleInfo";
import Interactives from "./Interactives";
import ArticleBody from "./ArticleBody.jsx";
import CommentList from "./CommentList.jsx";

function Article({ changeVotes }) {
  const { id } = useParams();
  const [article, setArticle] = useState({});

  function getArticleById(id) {
    return getArticleByIdData(id).then((data) => {
      setArticle(data);
    });
  }

  useEffect(() => {
    getArticleById(id);
  }, [id]);

  return article.article_id ? (
    <div>
      <Img article_img_url={article.article_img_url} />
      <ArticleInfo article={article} />
      <Interactives changeVotes={changeVotes} postData={article} />
      <ArticleBody body={article.body} />
      <CommentList id={id} />
    </div>
  ) : (
    <div>Loading...</div>
  );
}

export default Article;
