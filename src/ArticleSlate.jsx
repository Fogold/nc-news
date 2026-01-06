import Img from "./Img.jsx";
import ArticleInfo from "./ArticleInfo.jsx";
import Interactives from "./Interactives.jsx";
import "./App.css";

function ArticleSlate({ article }) {
  return (
    <div className="articleSlate">
      <Img article_img_url={article.article_img_url} />
      <ArticleInfo article={article} />
      <Interactives />
    </div>
  );
}

export default ArticleSlate;
