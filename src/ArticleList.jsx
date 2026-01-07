import ArticleSlate from "./ArticleSlate.jsx";

function ArticleList({ articleData, changeVotes }) {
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
