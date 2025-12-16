import { useEffect, useMemo, useState } from "react";
import { IdeaApi } from "./api.js";
import { IdeaForm } from "./components/IdeaForm.jsx";
import { IdeaCard } from "./components/IdeaCard.jsx";
import { AdminPanel } from "./components/AdminPanel.jsx";
import { AnalyticsPanel } from "./components/AnalyticsPanel.jsx";

const userIdKey = "idea-board-user-id";

function getUserId() {
  let id = localStorage.getItem(userIdKey);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(userIdKey, id);
  }
  return id;
}

export default function App() {
  const [ideas, setIdeas] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [adminKey, setAdminKey] = useState("");
  const [sort, setSort] = useState("recent");

  const userId = useMemo(() => getUserId(), []);

  const loadIdeas = async () => {
    const { data } = await IdeaApi.list({ sort });
    setIdeas(data);
  };

  const loadAnalytics = async () => {
    const { data } = await IdeaApi.analytics();
    setAnalytics(data);
  };

  useEffect(() => {
    loadIdeas();
  }, [sort]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const handleCreateIdea = async (payload) => {
    setLoading(true);
    try {
      await IdeaApi.create(payload);
      await Promise.all([loadIdeas(), loadAnalytics()]);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (id, value) => {
    await IdeaApi.vote(id, { value, userId });
    await Promise.all([loadIdeas(), loadAnalytics()]);
  };

  const handleComment = async (id, payload) => {
    await IdeaApi.comment(id, payload);
    await Promise.all([loadIdeas(), loadAnalytics()]);
  };

  const handleStatus = async (id, status) => {
    if (!adminKey) {
      alert("Enter admin key first");
      return;
    }
    try {
      await IdeaApi.updateStatus(id, { status }, adminKey);
      await Promise.all([loadIdeas(), loadAnalytics()]);
    } catch (err) {
      alert(err.response?.data?.message || "Admin action failed");
    }
  };

  const handleDelete = async (id) => {
    if (!adminKey) {
      alert("Enter admin key first");
      return;
    }
    try {
      await IdeaApi.remove(id, adminKey);
      await Promise.all([loadIdeas(), loadAnalytics()]);
    } catch (err) {
      alert(err.response?.data?.message || "Admin action failed");
    }
  };

  return (
    <div className="layout">
      <h1>Collaborative Idea Board</h1>
      <p className="muted">
        Share ideas, vote on priorities, and collaborate with your team.
      </p>

      <div className="grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
        <IdeaForm onSubmit={handleCreateIdea} loading={loading} />
        <AdminPanel onSetKey={setAdminKey} />
      </div>

      <div className="divider" />

      <div className="row" style={{ justifyContent: "space-between" }}>
        <h2>Ideas</h2>
        <div className="row">
          <span className="muted">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="recent">Recent</option>
            <option value="top">Top voted</option>
            <option value="active">Active</option>
          </select>
        </div>
      </div>

      <div className="grid">
        {ideas.map((idea) => (
          <IdeaCard
            key={idea._id}
            idea={idea}
            adminKey={adminKey}
            onVote={handleVote}
            onComment={handleComment}
            onStatusChange={handleStatus}
            onDelete={handleDelete}
          />
        ))}
        {ideas.length === 0 ? (
          <p className="muted">No ideas yet. Be the first to share one!</p>
        ) : null}
      </div>

      <div className="divider" />

      <AnalyticsPanel data={analytics} />
    </div>
  );
}

