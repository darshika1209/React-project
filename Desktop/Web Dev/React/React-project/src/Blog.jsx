export default function Blog() {
  const posts = [
    {
      title: "How I Built My Portfolio in 2 Weeks",
      excerpt: "A journey from design to deployment using React and Node.js...",
      date: "April 21, 2026"
    },
    {
      title: "5 Things I Learned Building Full-Stack",
      excerpt: "Key lessons that saved me weeks of confusion as a beginner...",
      date: "April 18, 2026"
    },
    {
      title: "From Freezing to Shipping",
      excerpt: "How I overcame overwhelm and finally started building real projects...",
      date: "April 15, 2026"
    }
  ];

  return (
    <section id="blog" style={{ padding: "80px 40px", backgroundColor: "#f8fafc" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "48px" }}>
          Latest Articles
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {posts.map((post, index) => (
            <div key={index} style={{
              backgroundColor: "white",
              padding: "28px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0"
            }}>
              <h3 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "10px" }}>
                {post.title}
              </h3>
              <p style={{ color: "#64748b", marginBottom: "16px", lineHeight: "1.6" }}>
                {post.excerpt}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#94a3b8", fontSize: "14px" }}>{post.date}</span>
                <a href="#" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "500" }}>
                  Read more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}