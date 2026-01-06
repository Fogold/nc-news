import Img from "./Img.jsx";
import ArticleInfo from "./ArticleInfo.jsx";
import Interactives from "./Interactives.jsx";
import "./App.css";

function ArticleSlate({ article, changeVotes }) {
  return (
    <div className="articleSlate">
      <span className="image-info-spread">
        <Img article_img_url={article.article_img_url} />
        <ArticleInfo article={article} />
      </span>
      <Interactives postData={article} changeVotes={changeVotes} />
    </div>
  );
}

export default ArticleSlate;
