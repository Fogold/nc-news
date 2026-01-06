import ReactDropdown from "./ReactDropdown.jsx";
import UserReactions from "./UserReactions.jsx";

function Interactives() {
  return (
    <div>
      <div>
        <button>Upvote</button>
        <button>Downvote</button>
        <div>Votes</div>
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
