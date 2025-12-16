import { useState } from "react";

export function IdeaForm({ onSubmit, loading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      authorName: authorName || "Anonymous",
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setTitle("");
    setDescription("");
    setAuthorName("");
    setTags("");
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Share a new idea</h2>
      <div>
        <label>Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Concise title"
          required
        />
      </div>
      <div>
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the idea, impact, and next steps"
          rows={4}
          required
        />
      </div>
      <div className="row">
        <div style={{ flex: 1 }}>
          <label>Your name</label>
          <input
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Anonymous"
          />
        </div>
        <div style={{ flex: 1 }}>
          <label>Tags</label>
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="innovation, ux, ops"
          />
        </div>
      </div>
      <button className="button" type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post idea"}
      </button>
    </form>
  );
}

