export default function Skills() {
  const skills = [
    { name: "React", level: 75 },
    { name: "JavaScript", level: 80 },
    { name: "Node.js", level: 65 },
    { name: "MongoDB", level: 60 },
    { name: "HTML & CSS", level: 90 },
    { name: "Git & GitHub", level: 70 }
  ];

  return (
    <section id="skills" style={{ padding: "80px 40px", backgroundColor: "white" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "48px" }}>
          Skills
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {skills.map((skill, index) => (
            <div key={index}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: "500", fontSize: "16px" }}>{skill.name}</span>
                <span style={{ color: "#64748b", fontSize: "14px" }}>{skill.level}%</span>
              </div>
              <div style={{ backgroundColor: "#e2e8f0", borderRadius: "999px", height: "10px" }}>
                <div style={{
                  width: `${skill.level}%`,
                  backgroundColor: "#3b82f6",
                  height: "10px",
                  borderRadius: "999px"
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}