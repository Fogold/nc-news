import axios from "axios";

export const getArticleData = () => {
  return axios
    .get("https://news-site-database-seed.onrender.com/api/articles")
    .then(({ data }) => {
      console.log(data);
      return data.articles;
    });
};

export const patchVotesOnArticle = (increment, id) => {
  return axios
    .patch(`https://news-site-database-seed.onrender.com/api/articles/${id}`, {
      inc_votes: increment,
    })
    .catch((err) => {
      console.log(err);
    });
};

export const postCommentOnArticle = (comment, id) => {
  return axios
    .post(
      `https://news-site-database-seed.onrender.com/api/articles/${id}`,
      comment
    )
    .catch((err) => {
      console.log(err);
    });
};
