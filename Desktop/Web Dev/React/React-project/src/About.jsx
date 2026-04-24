export default function About() {
  const skills = {
    frontend: ["React", "JavaScript", "HTML", "CSS"],
    backend: ["Node.js", "Express", "MongoDB"],
    tools: ["Git", "GitHub", "Figma", "VS Code"],
  };

  return (
    <section id="about" style={{ padding: "80px 40px", backgroundColor: "#f1f5f9" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "40px" }}>
          About Me
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "40px" }}>
          {/* Avatar */}
          <div style={{
            width: "150px", height: "150px",
            backgroundColor: "#3b82f6",
            borderRadius: "12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: "48px", fontWeight: "bold"
          }}>
            DK
          </div>

          {/* Bio + Skills */}
          <div>
            <p style={{ fontSize: "18px", marginBottom: "16px", color: "#374151", lineHeight: "1.7" }}>
              I'm a passionate full-stack developer who loves building 
              beautiful and functional web applications.
            </p>
            <p style={{ fontSize: "18px", marginBottom: "32px", color: "#374151", lineHeight: "1.7" }}>
              Currently improving my DSA skills while building real-world 
              projects. Looking for opportunities to grow as a developer.
            </p>

            {/* Skills */}
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} style={{ marginBottom: "16px" }}>
                <h3 style={{ fontWeight: "600", marginBottom: "8px", textTransform: "capitalize" }}>
                  {category}
                </h3>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {items.map((skill) => (
                    <span key={skill} style={{
                      backgroundColor: "#dbeafe",
                      color: "#1e40af",
                      padding: "6px 16px",
                      borderRadius: "999px",
                      fontSize: "14px"
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}