import "./App.css";

function ArticleInfo({ article }) {
  const date = new Date(article.created_at);
  return (
    <div className="articleInfo">
      <h2>{article.title}</h2>
      <div>Topic: {article.topic}</div>
      <div>Author: {article.author}</div>
      <div>
        Created at:
        {" " + date.toLocaleDateString("en-GB")}
      </div>
      <div>Comment count: {article.comment_count}</div>
    </div>
  );
}

export default ArticleInfo;
