import { useState } from "react";

export function IdeaCard({
  idea,
  onVote,
  onComment,
  onStatusChange,
  onDelete,
  adminKey,
}) {
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");

  const score = idea.score ?? idea.votes?.reduce((s, v) => s + v.value, 0) ?? 0;
  const upVotes =
    idea.upVotes ??
    idea.votes?.filter((v) => v.value === 1).length ??
    0;
  const downVotes =
    idea.downVotes ??
    idea.votes?.filter((v) => v.value === -1).length ??
    0;

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onComment(idea._id, {
      message: comment,
      authorName: name || "Anonymous",
    });
    setComment("");
  };

  return (
    <div className="card idea-card">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div className="row">
          <span className={`status ${idea.status}`}>{idea.status}</span>
          <span className="badge">Score {score}</span>
          <span className="badge">👍 {upVotes}</span>
          <span className="badge">👎 {downVotes}</span>
        </div>
        {idea.tags?.length ? (
          <div className="row muted">
            {idea.tags.map((tag) => (
              <span key={tag} className="badge">
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div>
        <h3>{idea.title}</h3>
        <p className="muted">{idea.description}</p>
        <small className="muted">
          by {idea.authorName || "Anonymous"} •{" "}
          {new Date(idea.createdAt).toLocaleString()}
        </small>
      </div>

      <div className="row">
        <button
          className="button"
          onClick={() => onVote(idea._id, 1)}
          type="button"
        >
          Upvote
        </button>
        <button
          className="button secondary"
          onClick={() => onVote(idea._id, -1)}
          type="button"
        >
          Downvote
        </button>
        {adminKey ? (
          <>
            <select
              value={idea.status}
              onChange={(e) => onStatusChange(idea._id, e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="archived">Archived</option>
            </select>
            <button
              className="button secondary"
              onClick={() => onDelete(idea._id)}
              type="button"
            >
              Delete
            </button>
          </>
        ) : null}
      </div>

      <form className="form" onSubmit={handleComment}>
        <div className="row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Leave a comment"
            required
          />
          <button className="button" type="submit">
            Comment
          </button>
        </div>
      </form>

      <div className="comments">
        {idea.comments?.length ? (
          idea.comments.map((c) => (
            <div key={c._id || c.createdAt} className="comment">
              <strong>{c.authorName || "Anonymous"}</strong>
              <div className="muted">{c.message}</div>
              <small className="muted">
                {c.createdAt ? new Date(c.createdAt).toLocaleString() : ""}
              </small>
            </div>
          ))
        ) : (
          <span className="muted">No comments yet</span>
        )}
      </div>
    </div>
  );
}

