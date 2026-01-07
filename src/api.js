import axios from "axios";

export const getArticleData = () => {
  return axios
    .get("https://news-site-database-seed.onrender.com/api/articles")
    .then(({ data }) => {
      return data.articles;
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getArticleByIdData = (id) => {
  return axios
    .get(`https://news-site-database-seed.onrender.com/api/articles/${id}`)
    .then(({ data }) => {
      return data.articles[0];
    })
    .catch((err) => {
      console.log(err);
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

export const getArticleComments = (id) => {
  return axios
    .get(
      `https://news-site-database-seed.onrender.com/api/articles/${id}/comments`
    )
    .then(({ data }) => {
      return data.comments;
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
