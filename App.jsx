
import { useState } from "react";
import "./App.css";

const tools = [
  {
    id: 1,
    icon: "✍️",
    name: "AI Writer",
    description: "Create articles, ideas and creative content.",
    color: "purple",
    category: "CREATIVE AI",
  },
  {
    id: 2,
    icon: "🎨",
    name: "AI Image Studio",
    description: "Explore creative concepts and image ideas.",
    color: "pink",
    category: "DESIGN AI",
  },
  {
    id: 3,
    icon: "🤖",
    name: "AI Assistant",
    description: "Your intelligent assistant for everyday tasks.",
    color: "blue",
    category: "SMART AI",
  },
  {
    id: 4,
    icon: "💻",
    name: "Code Assistant",
    description: "Understand code and explore programming ideas.",
    color: "cyan",
    category: "DEVELOPER AI",
  },
];

function App() {
  const [activeTool, setActiveTool] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");
  const [loading, setLoading] = useState(false);

  function openTool(tool) {
    setActiveTool(tool);
    setPrompt("");
    setResult("");
  }

  async function generateResult() {
    if (!prompt.trim()) {
      setResult("Please enter your idea first.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          tool: activeTool.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setResult(data.result);
    } catch (error) {
      setResult(
        error.message || "Could not connect to AI server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h2>AI NEXUS</h2>
            <span>INTELLIGENCE HUB</span>
          </div>
        </div>

        <div className="side-label">WORKSPACE</div>

        <nav className="navigation">
          {["Dashboard", "AI Tools", "My Projects", "Favorites"].map(
            (item, index) => (
              <button
                key={item}
                className={`nav-item ${
                  activePage === item ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item);
                  setActiveTool(null);
                }}
              >
                <span>{["⌂", "✧", "▣", "♡"][index]}</span>
                {item}
              </button>
            )
          )}
        </nav>

        <div className="side-label">SYSTEM</div>

        <button
          className="nav-item"
          onClick={() => alert("Settings coming soon!")}
        >
          <span>⚙</span>
          Settings
        </button>

        <div className="sidebar-bottom">
          <div className="mini-orb">✦</div>
          <h3>Explore the Future</h3>
          <p>Discover a smarter way to create.</p>
          <span className="version">AI NEXUS · V1.0</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <b>/</b>
            <strong>{activePage}</strong>
          </div>

          <div className="top-actions">
            <div className="status">
              <span className="status-dot"></span>
              All systems online
            </div>
            <div className="avatar">N</div>
          </div>
        </header>

        <section className="hero">
          <div className="hero-text">
            <span className="eyebrow">
              <span className="sparkle">✦</span> YOUR AI CREATIVE SPACE
            </span>

            <h1>
              Imagine More.
              <br />
              <span>Create Beyond.</span>
            </h1>

            <p>
              Welcome to your intelligent workspace.
              Explore powerful AI tools and turn your ideas
              into something extraordinary.
            </p>

            <button
              className="primary-button"
              onClick={() => {
                setActivePage("AI Tools");
                document.getElementById("tools-section")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              Explore AI Tools <span>↗</span>
            </button>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="planet">
              <div className="planet-shine"></div>
              <div className="planet-core">✦</div>
            </div>

            <div className="floating-chip chip-one">AI POWER</div>
            <div className="floating-chip chip-two">∞ CREATIVITY</div>
            <div className="floating-star star-one">✧</div>
            <div className="floating-star star-two">✦</div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple-icon">✧</div>
            <div>
              <span>AI TOOLS</span>
              <h2>04</h2>
              <small>Available tools</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue-icon">◈</div>
            <div>
              <span>PROJECTS</span>
              <h2>12</h2>
              <small>Creative workspace</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pink-icon">✦</div>
            <div>
              <span>IDEAS CREATED</span>
              <h2>28</h2>
              <small>Keep exploring</small>
            </div>
          </div>
        </section>

        <section className="tools-section" id="tools-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DISCOVER YOUR POTENTIAL</span>
              <h2>Explore AI Tools</h2>
              <p>Everything you need to bring your ideas to life.</p>
            </div>
            <span className="tool-count">04 TOOLS</span>
          </div>

          <div className="tools-grid">
            {tools.map((tool, index) => (
              <article
                className={`tool-card ${tool.color}`}
                key={tool.id}
                style={{ "--delay": `${index * 0.12}s` }}
              >
                <div className="card-top">
                  <div className="tool-icon">{tool.icon}</div>
                  <span className="card-number">
                    0{tool.id}
                  </span>
                </div>

                <span className="tool-category">
                  {tool.category}
                </span>

                <h3>{tool.name}</h3>
                <p>{tool.description}</p>

                <button
                  className="explore-button"
                  onClick={() => openTool(tool)}
                >
                  Explore Tool <span>↗</span>
                </button>

                <div className="card-decoration"></div>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 AI NEXUS</span>
          <span>DESIGNED FOR THE FUTURE ✦</span>
        </footer>
      </main>

      {activeTool && (
        <div
          className="modal-overlay"
          onClick={() => {
            if (!loading) setActiveTool(null);
          }}
        >
          <section
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setActiveTool(null)}
              disabled={loading}
            >
              ×
            </button>

            <div className={`modal-icon ${activeTool.color}`}>
              {activeTool.icon}
            </div>

            <span className="eyebrow">
              {activeTool.category}
            </span>

            <h2>{activeTool.name}</h2>
            <p>{activeTool.description}</p>

            <label htmlFor="prompt">YOUR PROMPT</label>

            <textarea
              id="prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Describe your idea here..."
              disabled={loading}
            />

            <button
              className="primary-button generate-button"
              onClick={generateResult}
              disabled={loading}
            >
              {loading ? "Generating..." : "✦ Generate"}
            </button>

            {loading && (
              <div className="result-box">
                AI NEXUS is thinking...
              </div>
            )}

            {result && !loading && (
              <div className="result-box">
                {result}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
