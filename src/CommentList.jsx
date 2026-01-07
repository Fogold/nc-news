import { useState, useEffect } from "react";

import { getArticleComments } from "./api.js";

import CommentSlate from "./CommentSlate.jsx";

function CommentList({ id }) {
  const [comments, setComments] = useState([]);

  function getComments(id) {
    return getArticleComments(id).then((data) => {
      setComments(data);
    });
  }

  useEffect(() => {
    getComments(id);
  }, [id]);

  return (
    <ul>
      {comments.map((comment) => (
        <CommentSlate key={comment.comment_id} comment={comment} />
      ))}
    </ul>
  );
}

export default CommentList;
