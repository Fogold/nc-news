import "./App.css";

function CommentSlate({ comment }) {
  const date = new Date(comment.created_at);
  return (
    <div className="comment-slate">
      <h3>{comment.author}</h3>
      <div>{comment.body}</div>
      <div>Votes: {comment.votes}</div>
      <div>Created At:{" " + date.toLocaleDateString("en-GB")}</div>
    </div>
  );
}

export default CommentSlate;
