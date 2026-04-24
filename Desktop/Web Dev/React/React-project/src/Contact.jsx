export default function Contact() {
  return (
    <section id="contact" style={{
      padding: "80px 40px",
      backgroundColor: "#0f172a",
      color: "white"
    }}>
      <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "16px" }}>
          Let's Work Together
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: "48px", fontSize: "18px" }}>
          Open to internships and collaboration opportunities!
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <input
            type="text"
            placeholder="Your Name"
            style={{
              padding: "14px 20px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              outline: "none"
            }}
          />
          <input
            type="email"
            placeholder="Your Email"
            style={{
              padding: "14px 20px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              outline: "none"
            }}
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            style={{
              padding: "14px 20px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px",
              outline: "none",
              resize: "vertical"
            }}
          />
          <button style={{
            backgroundColor: "#3b82f6",
            color: "white",
            padding: "14px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer"
          }}>
            Send Message
          </button>
        </div>

        <div style={{ marginTop: "40px", display: "flex", gap: "24px", justifyContent: "center" }}>
          <a href="mailto:your@email.com" style={{ color: "#60a5fa", textDecoration: "none" }}>Email</a>
          <a href="https://linkedin.com" style={{ color: "#60a5fa", textDecoration: "none" }}>LinkedIn</a>
          <a href="https://github.com" style={{ color: "#60a5fa", textDecoration: "none" }}>GitHub</a>
        </div>
      </div>
    </section>
  );
}