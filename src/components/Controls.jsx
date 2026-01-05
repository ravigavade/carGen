export default function Controls({ setColor, currentColor }) {
  const colors = {
    blue: "#1f4ed8",
    black: "#111111",
    white: "#f5f5f5",
    gray: "#7a7a7a",
  };

  return (
    <div style={styles.panel}>
      <h4 style={{ marginBottom: 8 }}>Body Color</h4>
      {Object.entries(colors).map(([name, value]) => (
        <button
          key={name}
          onClick={() => setColor(value)}
          style={{
            ...styles.button,
            border:
              currentColor === value
                ? "2px solid white"
                : "1px solid #444",
          }}
        >
          {name.charAt(0).toUpperCase() + name.slice(1)}
        </button>
      ))}
    </div>
  );
}

const styles = {
  panel: {
    position: "absolute",
    top: 20,
    right: 20,
    background: "#111",
    padding: 12,
    borderRadius: 10,
    color: "white",
  },
  button: {
    display: "block",
    width: "100%",
    padding: "8px 12px",
    marginBottom: 6,
    background: "#222",
    color: "white",
    borderRadius: 6,
    cursor: "pointer",
  },
};
