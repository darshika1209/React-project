export default function Hero() {
  return (
    <section style={{
      height: "100vh",
      background: "linear-gradient(135deg, #0f172a, #4c1d95, #0f172a)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      textAlign: "center",
      padding: "0 20px"
    }}>
      <div>
        <h1 style={{ fontSize: "64px", fontWeight: "bold", marginBottom: "20px" }}>
          Hi, I'm Darshi 👋
        </h1>

        <p style={{ fontSize: "22px", color: "#cbd5e1", marginBottom: "40px" }}>
          Full-stack developer building modern web products
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          <a href="#projects" style={{
            backgroundColor: "#3b82f6",
            color: "white",
            padding: "14px 32px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600"
          }}>
            View My Work
          </a>

          <a href="#contact" style={{
            border: "2px solid white",
            color: "white",
            padding: "14px 32px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600"
          }}>
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}