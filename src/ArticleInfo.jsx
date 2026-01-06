import "./App.css";

function ArticleInfo({ article }) {
  return (
    <div className="articleInfo">
      <div>{article.title}</div>
      <div>{article.topic}</div>
      <div>{article.author}</div>
      <div>{article.created_at}</div>
    </div>
  );
}

export default ArticleInfo;
