"use client";

export default function Home() {
  const openUrl = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const Button = ({ label, url }) => (
    <button
      onClick={() => openUrl(url)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "14px 20px",
        fontSize: 16,
        fontWeight: 600,
        borderRadius: 12,
        background: "#111827",
        color: "#fff",
        border: "1px solid #1f2937",
        cursor: "pointer",
        boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
        transition: "transform 120ms ease, box-shadow 120ms ease",
      }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "translateY(1px)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {label}
    </button>
  );

  return (
    <main
      style={{
        height: "100svh",
        display: "grid",
        placeItems: "center",
        background:
          "radial-gradient(1000px 600px at 50% -20%, rgba(59,130,246,0.25), transparent), #0b1020",
        color: "#e5e7eb",
      }}
    >
      <div style={{ textAlign: "center", padding: 24 }}>
        <h1 style={{ margin: 0, fontSize: 40, lineHeight: 1.1 }}>Quick Launch</h1>
        <p style={{ marginTop: 12, opacity: 0.85 }}>
          Choose a destination below. Links open in a new tab.
        </p>
        <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <Button label="Open Google" url="https://www.google.com" />
          <Button label="Open ChatGPT" url="https://chatgpt.com" />
        </div>
        <div style={{ marginTop: 16, fontSize: 12, opacity: 0.7 }}>
          If buttons are blocked, use these links: {" "}
          <a href="https://www.google.com" target="_blank" rel="noopener noreferrer" style={{ color: "#93c5fd" }}>
            google.com
          </a>{" "}
          ? {" "}
          <a href="https://chatgpt.com" target="_blank" rel="noopener noreferrer" style={{ color: "#93c5fd" }}>
            chatgpt.com
          </a>
        </div>
      </div>
    </main>
  );
}
