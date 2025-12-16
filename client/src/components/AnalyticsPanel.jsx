export function AnalyticsPanel({ data }) {
  if (!data) return null;
  const { totals = {}, topIdeas = [], recentActivity = [] } = data;

  return (
    <div className="card">
      <h2>Analytics</h2>
      <div className="analytics-grid">
        <div className="card">
          <h3>Totals</h3>
          <p>Ideas: {totals.ideas ?? 0}</p>
          <p>Comments: {totals.comments ?? 0}</p>
          <p>Votes: {totals.votes ?? 0}</p>
        </div>
        <div className="card">
          <h3>Top ideas</h3>
          {topIdeas.length === 0 ? (
            <p className="muted">No ideas yet</p>
          ) : (
            topIdeas.map((idea) => (
              <div key={idea._id} style={{ marginBottom: 8 }}>
                <strong>{idea.title}</strong>
                <div className="muted">Score {idea.score ?? 0}</div>
              </div>
            ))
          )}
        </div>
        <div className="card">
          <h3>Recent activity</h3>
          {recentActivity.length === 0 ? (
            <p className="muted">Nothing yet</p>
          ) : (
            recentActivity.map((item) => (
              <div key={item._id} style={{ marginBottom: 8 }}>
                <strong>{item.title}</strong>
                <div className="muted">
                  Updated {new Date(item.updatedAt).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

