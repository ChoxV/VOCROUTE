export default function VoiceOrb({ state }) {
  // state: "idle" | "wake" | "listening" | "thinking" | "speaking"
  const colors = {
    idle:      "#90a4ae",
    wake:      "#66bb6a",
    listening: "#ef5350",
    thinking:  "#42a5f5",
    speaking:  "#ab47bc",
  };
  const labels = {
    idle:      "Say "Hey Transit"",
    wake:      "Wake word detected!",
    listening: "Listening…",
    thinking:  "Thinking…",
    speaking:  "Speaking…",
  };
  const pulse = ["listening", "speaking"].includes(state);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{
        width: 90, height: 90, borderRadius: "50%",
        background: colors[state],
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 34,
        boxShadow: pulse ? `0 0 0 12px ${colors[state]}44` : "none",
        transition: "background .3s, box-shadow .3s",
        animation: pulse ? "pulse 1.2s infinite" : "none",
      }}>
        {state === "thinking" ? "⏳" : "🎤"}
      </div>
      <p style={{ margin: 0, fontSize: 13, color: "#666" }}>{labels[state]}</p>
      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 ${colors[state]}66; }
          50%       { box-shadow: 0 0 0 16px ${colors[state]}22; }
        }
      `}</style>
    </div>
  );
}