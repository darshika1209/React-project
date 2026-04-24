export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "My personal portfolio built with React and Node.js",
      tech: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/yourname",
      live: "#"
    },
    {
      title: "E-commerce App",
      description: "Full-stack shopping app with cart and payments",
      tech: ["React", "Express", "MongoDB"],
      github: "https://github.com/yourname",
      live: "#"
    },
    {
      title: "Chat Application",
      description: "Real-time chat app using Socket.io",
      tech: ["React", "Socket.io", "Node.js"],
      github: "https://github.com/yourname",
      live: "#"
    }
  ];

  return (
    <section id="projects" style={{ padding: "80px 40px", backgroundColor: "white" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "48px" }}>
          My Projects
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {projects.map((project, index) => (
            <div key={index} style={{
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "24px",
              transition: "box-shadow 0.3s"
            }}>
              <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>
                {project.title}
              </h3>
              <p style={{ color: "#64748b", marginBottom: "16px", lineHeight: "1.6" }}>
                {project.description}
              </p>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                {project.tech.map((t) => (
                  <span key={t} style={{
                    backgroundColor: "#f1f5f9",
                    color: "#475569",
                    padding: "4px 12px",
                    borderRadius: "999px",
                    fontSize: "13px"
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: "16px" }}>
                <a href={project.github} style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "500" }}>
                  GitHub →
                </a>
                <a href={project.live} style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "500" }}>
                  Live Demo →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}