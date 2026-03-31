export default function ResultCard({ reply, intent, data }) {
  if (!reply) return null;
  const icons = { eta: "🕐", fare: "💰", route: "🗺️", nearby: "📍", unknown: "❓" };
  return (
    <div style={{
      marginTop: 20, padding: "16px 20px", borderRadius: 14,
      background: "#f0f4ff", maxWidth: 460, width: "100%",
      borderLeft: "4px solid #42a5f5"
    }}>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 6 }}>
        {icons[intent] || "🚌"} {intent?.toUpperCase()}
      </div>
      <p style={{ margin: 0, fontSize: 16, color: "#1a1a2e" }}>{reply}</p>
      {data && Object.keys(data).length > 0 && (
        <details style={{ marginTop: 10 }}>
          <summary style={{ fontSize: 12, color: "#888", cursor: "pointer" }}>Raw data</summary>
          <pre style={{ fontSize: 11, marginTop: 6, color: "#555" }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}