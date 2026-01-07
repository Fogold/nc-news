import Description from "./Description.jsx";
import ArticleList from "./ArticleList.jsx";

function Home({ articleData, changeVotes }) {
  return (
    <div>
      <Description />
      <ArticleList articleData={articleData} changeVotes={changeVotes} />
    </div>
  );
}

export default Home;
