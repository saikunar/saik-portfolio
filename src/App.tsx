import { FaGithub, FaLinkedin } from "react-icons/fa";

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", scrollBehavior: "smooth" }}>

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 50px",
          position: "fixed",
          width: "100%",
          top: 0,
          backgroundColor: "#0f172a",
          color: "white",
          zIndex: 1000
        }}
      >
        <h2 style={{ color: "#38bdf8" }}>SAIK</h2>
        <div style={{ display: "flex", gap: "30px", cursor: "pointer" }}>
          <a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a>
          <a href="#skills" style={{ color: "white", textDecoration: "none" }}>Skills</a>
          <a href="#projects" style={{ color: "white", textDecoration: "none" }}>Projects</a>
          <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        id="home"
        style={{
          height: "100vh",
          backgroundColor: "#0f172a",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          paddingTop: "80px"
        }}
      >
        <h1 style={{ fontSize: "3rem" }}>
          Hi, I'm <span style={{ color: "#38bdf8" }}>SAI KUMAR</span> 👋
        </h1>
        <h3 style={{ marginTop: "20px", color: "#cbd5e1" }}>
          AI / ML Engineer
        </h3>
        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          Building intelligent systems & modern web apps 🚀
        </p>

        <a href="#projects">
          <button
            style={{
              marginTop: "30px",
              padding: "12px 25px",
              backgroundColor: "#38bdf8",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            View Projects
          </button>
        </a>
      </div>

      {/* Skills Section */}
      <div
        id="skills"
        style={{
          padding: "100px",
          backgroundColor: "#1e293b",
          color: "white",
          textAlign: "center"
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "50px", color: "#38bdf8" }}>
          My Skills
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px"
          }}
        >
          {["Python", "Machine Learning", "Deep Learning", "React", "FastAPI", "HuggingFace"].map((skill, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#334155",
                padding: "30px",
                borderRadius: "12px",
                fontWeight: "bold"
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div
        id="projects"
        style={{
          padding: "100px",
          backgroundColor: "#0f172a",
          color: "white",
          textAlign: "center"
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "50px", color: "#38bdf8" }}>
          My Projects
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px"
          }}
        >
          {[
            {
              title: "AI Chatbot",
              desc: "Built intelligent chatbot using NLP & Transformers",
            },
            {
              title: "Health Prediction System",
              desc: "ML model for disease prediction",
            }
          ].map((project, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#1e293b",
                padding: "30px",
                borderRadius: "12px"
              }}
            >
              <h3 style={{ color: "#38bdf8" }}>{project.title}</h3>
              <p style={{ color: "#cbd5e1", marginTop: "10px" }}>{project.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div
        id="contact"
        style={{
          padding: "100px",
          backgroundColor: "#1e293b",
          color: "white",
          textAlign: "center"
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "30px", color: "#38bdf8" }}>
          Contact Me
        </h2>

        <p style={{ marginBottom: "20px", color: "#cbd5e1" }}>
          Let’s build something amazing together 🚀
        </p>

        <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
          Email: mahendarsairam@gmail.com
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "30px", fontSize: "30px" }}>
          <a href="https://github.com/saikunar" target="_blank" style={{ color: "white" }}>
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/sai-kumar-881218259?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" style={{ color: "white" }}>
            <FaLinkedin />
          </a>
        </div>
      </div>

    </div>
  );
}

export default App;