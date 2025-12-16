import { useState } from "react";

export function AdminPanel({ onSetKey }) {
  const [key, setKey] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSetKey(key);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Admin tools</h2>
      <p className="muted">
        Provide the admin key to moderate ideas (approve, archive, delete).
      </p>
      <div className="row">
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter admin key"
        />
        <button className="button" type="submit">
          Unlock
        </button>
      </div>
    </form>
  );
}

