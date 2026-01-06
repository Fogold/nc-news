import ReactDropdown from "./ReactDropdown.jsx";
import UserReactions from "./UserReactions.jsx";
import "./App.css";

function Interactives({ postData, changeVotes }) {
  let votes = postData.votes;
  return (
    <div className="interactives">
      <div>
        <button
          onClick={() =>
            changeVotes(1, postData.article_id || postData.comment_id)
          }
        >
          Upvote
        </button>
        <button
          onClick={() =>
            changeVotes(-1, postData.article_id || postData.comment_id)
          }
        >
          Downvote
        </button>
        <div>{votes}</div>
      </div>
      <div>
        <ReactDropdown />
        <UserReactions />
      </div>
      <button>Reply</button>
    </div>
  );
}

export default Interactives;
