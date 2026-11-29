import React, { useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import info from "../my_info.json";
import "./style.css";

const base = import.meta.env.BASE_URL;
const cvUrl = `${base}${info.cv}`;
const themes = ["solarized", "cachyos", "matrix", "tokyo"];
const projectSlug = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const commands = ["help", "neofetch", "whoami", "about", "projects", "ls", "cat", "contact", "skills", "theme", "wget", "clear", "sudo", "pwd", "date"];

function Link({ href, children, download = false }) {
  return <a href={href} {...(download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}>{children} <span aria-hidden="true">↗</span></a>;
}

function Prompt() {
  return <span className="prompt"><span className="green">user</span><span className="muted">@</span><span className="cyan">portfolio</span><span className="muted">:</span><span className="blue">~</span><span className="muted">$</span></span>;
}

function Title({ children }) {
  return <div className="output-title">{children}</div>;
}

function Project({ project }) {
  return (
    <div className="project-detail">
      <Title>{project.title} <span className="muted">[{project.category}]</span></Title>
      <p>{project.summary}</p>
      <p><span className="cyan">stack:</span> {project.stack.join(" · ")}</p>
      <div className="project-links">
        {project.demo && <Link href={project.demo}>live demo</Link>}
        {project.repos.map((repo) => <Link key={repo.url} href={repo.url}>{repo.label}</Link>)}
      </div>
    </div>
  );
}

function Neofetch() {
  return (
    <div className="neofetch">
      <pre className="ascii" aria-hidden="true">{`  ╭──────────────────────╮
  │  ██████╗ ███████╗    │
  │  ██╔══██╗██╔════╝    │
  │  ██████╔╝█████╗      │
  │  ██╔══██╗██╔══╝      │
  │  ██████╔╝██║         │
  │  ╚═════╝ ╚═╝         │
  ├──────────┬───────────┤
  │  PYTHON  │  SYSTEMS  │
  ╰──────────┴───────────╯`}</pre>
      <div className="specs">
        <Title>{info.name}<span className="cyan">@portfolio</span></Title>
        <div className="separator">──────────────────────────</div>
        <div><span className="cyan">Role</span> {info.role}</div>
        <div><span className="cyan">Location</span> {info.location}</div>
        <div><span className="cyan">Focus</span> {info.focus.join(", ")}</div>
        <div><span className="cyan">Now</span> {info.education[0].institution} · {info.education[0].program}</div>
        <div><span className="cyan">Languages</span> {info.languages.join(" · ")}</div>
        <div className="swatches" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="block">
      <Title>about.md</Title>
      <p>{info.about}</p>
      <Title>experience/</Title>
      {info.experience.map((job) => (
        <div className="entry" key={`${job.company}-${job.role}`}>
          <div><span className="green">{job.role}</span> · {job.company} <span className="muted">({job.period})</span></div>
          <div className="muted">{job.location}</div>
          <p>{job.description}</p>
        </div>
      ))}
      <Title>education/</Title>
      {info.education.map((item) => (
        <div className="entry" key={item.program}>
          <span className="green">{item.program}</span> · {item.institution} <span className="muted">({item.period})</span>
        </div>
      ))}
    </div>
  );
}

function Help() {
  return (
    <div className="block">
      <Title>Available commands</Title>
      <div className="help-grid">
        <span>neofetch</span><span>Profile overview</span>
        <span>whoami</span><span>Short introduction</span>
        <span>about</span><span>Experience & education</span>
        <span>projects</span><span>View selected work</span>
        <span>ls projects/</span><span>List project files</span>
        <span>cat projects/&lt;name&gt;.md</span><span>Read a project</span>
        <span>cat about.md</span><span>About me</span>
        <span>cat contact.txt</span><span>Ways to get in touch</span>
        <span>skills</span><span>Expertise, technologies & tooling</span>
        <span>cat skills.txt</span><span>Read the skills file</span>
        <span>theme [name]</span><span>List / switch color themes</span>
        <span>wget cv.pdf</span><span>Download my CV</span>
        <span>clear</span><span>Clear terminal</span>
      </div>
      <p className="muted small">↑/↓ history · Tab completes commands · Ctrl+L clears</p>
    </div>
  );
}

function Projects() {
  return (
    <div className="block">
      <Title>projects/ <span className="muted">({info.projects.length} entries)</span></Title>
      {info.projects.map((project) => (
        <div className="project-summary" key={project.title}>
          <div><span className="green">▸ {project.title}</span> <span className="muted">[{project.category}]</span></div>
          <p>{project.summary}</p>
          <div className="muted small">{project.stack.join(" · ")}</div>
          <div className="project-links">
            {project.demo && <Link href={project.demo}>demo</Link>}
            {project.repos.map((repo) => <Link key={repo.url} href={repo.url}>{repo.label}</Link>)}
          </div>
          <div className="muted small">cat projects/{projectSlug(project.title)}.md</div>
        </div>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <div className="block">
      <Title>contact.txt</Title>
      <p>{info.availability}</p>
      <div><span className="cyan">email</span> <Link href={`mailto:${info.email}`}>{info.email}</Link></div>
      {info.links.map((link) => <div key={link.label}><span className="cyan">{link.label.toLowerCase()}</span> <Link href={link.url}>{link.url}</Link></div>)}
      <div><span className="cyan">cv</span> <Link href={cvUrl} download>download PDF</Link></div>
    </div>
  );
}

function Skills() {
  return (
    <div className="skills-output">
      <Title>skills.txt</Title>
      <div className="skills-section">
        <div className="skills-heading">EXPERTISE <span className="muted">/ self-assessed, out of 10</span></div>
        {(info.skills.expertise ?? []).map(({ name, level }) => {
          const score = Number.isInteger(level) && level >= 0 && level <= 10 ? level : null;
          return (
            <div className="expertise-row" key={name}>
              <span className="expertise-name">{name}</span>
              {score === null
                ? <span className="muted">not rated</span>
                : <>
                    <span className="expertise-bar" aria-hidden="true"><span className="green">{"█".repeat(score)}</span><span className="muted">{"░".repeat(10 - score)}</span></span>
                    <span className="expertise-score">{score}/10</span>
                  </>}
            </div>
          );
        })}
        {!info.skills.expertise?.length && <span className="muted">No self-ratings added yet.</span>}
      </div>
      <div className="skills-section">
        <div className="skills-heading">TECHNOLOGIES</div>
        <div className="skills-tags">{info.skills.technologies.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </div>
      <div className="skills-section">
        <div className="skills-heading">DEPLOYMENT & TOOLING</div>
        <div className="skills-tags">{info.skills.deployment.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </div>
      <div className="skills-section">
        <div className="skills-heading">LANGUAGES</div>
        <div>{info.languages.join(" · ")}</div>
      </div>
    </div>
  );
}

function TypedResult({ children }) {
  const source = useRef(null);
  const stage = useRef(null);
  const [typing, setTyping] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useLayoutEffect(() => {
    if (!typing || !source.current || !stage.current) return;

    // Animate a copy, not the nodes owned by React. Once finished, swap in
    // the real output so links, downloads and accessibility work normally.
    const copy = source.current.cloneNode(true);
    copy.classList.remove("typing-source");
    copy.removeAttribute("aria-hidden");
    stage.current.appendChild(copy);
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      nodes.push({ node, text: node.nodeValue });
      node.nodeValue = "";
    }
    const length = nodes.reduce((sum, item) => sum + item.text.length, 0);
    const duration = Math.min(900, Math.max(200, length * 2));
    let frame;
    let start;

    function tick(time) {
      if (start === undefined) start = time;
      let remaining = Math.min(length, Math.ceil((time - start) / duration * length));
      for (const item of nodes) {
        const visible = Math.min(remaining, item.text.length);
        item.node.nodeValue = item.text.slice(0, visible);
        remaining -= visible;
      }
      const screen = stage.current?.closest(".screen");
      if (screen) screen.scrollTop = screen.scrollHeight;
      if (time - start >= duration) {
        setTyping(false);
      } else {
        frame = requestAnimationFrame(tick);
      }
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      stage.current?.replaceChildren();
    };
  }, [typing]);

  return (
    <div className="typed-result">
      {typing && <div className="typing-stage" ref={stage} aria-hidden="true" />}
      <div className={typing ? "typing-source" : ""} ref={source} aria-hidden={typing}>
        {children}
      </div>
    </div>
  );
}

function commandResult(raw, theme) {
  const [name, ...args] = raw.trim().split(/\s+/);
  const target = args.join(" ").replace(/^\.\//, "").replace(/\/$/, "");
  switch (name.toLowerCase()) {
    case "help":
    case "man":
      return <Help />;
    case "neofetch":
      return <Neofetch />;
    case "whoami":
      return <p className="block">{info.intro}</p>;
    case "about":
      return <About />;
    case "projects":
    case "work":
      return <Projects />;
    case "ls":
      if (!target || target === "projects") return <div className="block">{info.projects.map((p) => <div key={p.title}><span className="green">projects/{projectSlug(p.title)}.md</span></div>)}</div>;
      if (target === "socials") return <Contact />;
      return <span className="red">ls: cannot access '{target}': no such directory</span>;
    case "cat":
      if (target === "about.md") return <About />;
      if (target === "contact.txt") return <Contact />;
      if (target === "skills.txt") return <Skills />;
      if (target === "resume.pdf" || target === "cv.pdf") return <Link href={cvUrl} download>download CV (PDF)</Link>;
      if (target.startsWith("projects/") && target.endsWith(".md")) {
        const project = info.projects.find((p) => projectSlug(p.title) === target.slice(9, -3));
        return project ? <Project project={project} /> : <span className="red">cat: {target}: no such file</span>;
      }
      return <span className="red">cat: {target || "missing file"}: no such file</span>;
    case "contact":
      return <Contact />;
    case "skills":
      return <Skills />;
    case "theme":
    case "themes":
      if (!target) return <div className="block"><Title>Available themes</Title>{themes.map((t) => <div key={t} className={t === theme ? "green" : ""}>{t} {t === theme ? "← active" : ""}</div>)}<p className="muted small">Switch with: theme solarized</p></div>;
      return themes.includes(target) ? <span className="green">Theme set to {target}</span> : <span className="red">Unknown theme: {target}. Try `theme` for options.</span>;
    case "wget":
      return target === "cv.pdf" || target === info.cv
        ? <Link href={cvUrl} download>download CV (PDF)</Link>
        : <span className="red">wget: file not found: {target || "(missing filename)"}</span>;
    case "sudo":
      return target === "hire-me" ? <span>Permission granted. <Link href={`mailto:${info.email}`}>Send me an email</Link></span> : <span className="red">sudo: command not found</span>;
    case "pwd":
      return <span>/home/user/portfolio</span>;
    case "date":
      return <span>{new Date().toLocaleString()}</span>;
    default:
      return <span className="red">command not found: {name}. Try `help`.</span>;
  }
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio:theme");
      return themes.includes(saved) ? saved : "solarized";
    } catch {
      return "solarized";
    }
  });
  const [output, setOutput] = useState(() => [
    { id: 0, content: <><span className="muted">Welcome to {info.name}'s portfolio.</span><br /><span>Type <span className="cyan">help</span> for commands or try <span className="cyan">neofetch</span>.</span></> },
    { id: 1, command: "neofetch", content: <Neofetch /> },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const screen = useRef(null);
  const field = useRef(null);
  const nextId = useRef(2);

  useLayoutEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [output]);

  function run(raw) {
    const text = raw.trim();
    if (!text) return;
    setHistory((previous) => [...previous, text]);
    setHistoryIndex(history.length + 1);
    if (text.toLowerCase() === "clear") {
      setOutput([]);
      return;
    }
    const [name, target] = text.toLowerCase().split(/\s+/);
    if ((name === "theme" || name === "themes") && themes.includes(target)) {
      setTheme(target);
      try { localStorage.setItem("portfolio:theme", target); } catch { /* storage may be disabled */ }
    }
    const content = commandResult(text, theme);
    const id = nextId.current++;
    setOutput((previous) => [...previous, { id, command: text, content }]);
  }

  function onKeyDown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setOutput([]);
    } else if (event.key === "ArrowUp" && history.length) {
      event.preventDefault();
      const next = Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (event.key === "ArrowDown" && history.length) {
      event.preventDefault();
      const next = Math.min(history.length, historyIndex + 1);
      setHistoryIndex(next);
      setInput(history[next] ?? "");
    } else if (event.key === "Tab") {
      event.preventDefault();
      const matches = commands.filter((name) => name.startsWith(input.trim().toLowerCase()));
      if (matches.length === 1) setInput(`${matches[0]} `);
    }
  }

  return (
    <main className="workspace" data-theme={theme}>
      <div className="terminal" onClick={(event) => { if (!event.target.closest("a, button")) field.current?.focus(); }}>
        <header className="chrome">
          <div className="dots" aria-hidden="true"><i /><i /><i /></div>
          <span>user@portfolio: ~</span>
          <span className="chrome-right">react / {theme}</span>
        </header>
        <section ref={screen} className="screen" role="log" aria-live="polite" aria-label="Terminal output">
          {output.map((item) => (
            <div className="line" key={item.id}>
              {item.command && <div className="command-line"><Prompt /> <span>{item.command}</span></div>}
              <div className="result"><TypedResult>{item.content}</TypedResult></div>
            </div>
          ))}
        </section>
        <form className="input-row" onSubmit={(event) => { event.preventDefault(); run(input); setInput(""); field.current?.focus(); }}>
          <label htmlFor="terminal-input"><Prompt /></label>
          <input id="terminal-input" ref={field} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Terminal command" placeholder="type a command…" />
          <span className="cursor" aria-hidden="true" />
        </form>
      </div>
      <div className="footer"><span>{info.name} · {info.location}</span><span>React / GitHub Pages · <Link href={cvUrl} download>CV</Link></span></div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
