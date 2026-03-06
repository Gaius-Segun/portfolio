import { useEffect, useRef } from "react";
import cafeteriaScreenshot from "../assets/cafeteria-1.png.png.png";

const projects = [
  {
    title: "Office Cafeteria System",
    description:
      "Responsive cafeteria ordering + dashboard UI with dynamic menu rendering and reusable components.",
    stack: ["React", "Tailwind", "Vite"],
    features: [
      "Role-based UI layout (admin/user)",
      "Menu filtering + clean UI states",
      "Reusable component structure",
    ],
    live: "https://office-cafeteria-system.vercel.app",
    github: "https://github.com/Gaius-Segun/office-cafeteria-system",
    status: "Shipped",
    image: cafeteriaScreenshot,
  },
  {
    title: "Project Two",
    description:
      "In progress — a dashboard-style React app with tables, filters, and clean UI state handling.",
    stack: ["React", "Tailwind"],
    features: ["Pagination + filtering", "Loading/empty/error states", "Reusable UI components"],
    live: null,
    github: null,
    status: "In Progress",
  },
  {
    title: "Project Three",
    description:
      "In progress — a product-style UI with forms, validation, and a polished UX flow.",
    stack: ["React", "Tailwind"],
    features: ["Form validation", "Multi-step flow", "Responsive layout"],
    live: null,
    github: null,
    status: "In Progress",
  },
];

// Inject styles once
const styleTag = document.createElement("style");
styleTag.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  .projects-root * { font-family: 'DM Sans', sans-serif; }
  .projects-root h2, .projects-root h3 { font-family: 'Syne', sans-serif; }

  @keyframes proj-fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes proj-fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes proj-slideRight {
    from { opacity: 0; transform: translateX(-20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes proj-lineGrow {
    from { width: 0; opacity: 0; }
    to   { width: 2.5rem; opacity: 1; }
  }
  @keyframes proj-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes proj-borderPulse {
    0%,100% { border-color: rgba(255,255,255,0.08); }
    50%      { border-color: rgba(251,191,36,0.22); }
  }
  @keyframes proj-orbDrift {
    0%,100% { transform: translate(0,0); }
    50%      { transform: translate(30px,-20px); }
  }

  .proj-reveal {
    opacity: 0;
    transform: translateY(36px);
    transition: opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1);
  }
  .proj-reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .proj-header-reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s cubic-bezier(.22,1,.36,1), transform 0.6s cubic-bezier(.22,1,.36,1);
  }
  .proj-header-reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .proj-glass {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    transition: border-color 0.35s, box-shadow 0.35s, transform 0.35s;
  }
  .proj-glass:hover {
    border-color: rgba(251,191,36,0.22);
    box-shadow: 0 12px 48px rgba(251,191,36,0.07), 0 2px 16px rgba(0,0,0,0.5);
    transform: translateY(-4px);
  }

  .proj-shipped-card {
    border-color: rgba(251,191,36,0.15);
    animation: proj-borderPulse 5s ease-in-out infinite;
  }
  .proj-shipped-card:hover {
    border-color: rgba(251,191,36,0.4) !important;
    box-shadow: 0 12px 48px rgba(251,191,36,0.12), 0 2px 16px rgba(0,0,0,0.5) !important;
  }

  .proj-img-wrap {
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.08);
  }
  .proj-img-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55) 100%);
    pointer-events: none;
  }
  .proj-img-wrap img {
    transition: transform 0.6s cubic-bezier(.22,1,.36,1);
    display: block;
    width: 100%;
  }
  .proj-glass:hover .proj-img-wrap img {
    transform: scale(1.04);
  }

  .proj-placeholder {
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 14px;
    background: rgba(255,255,255,0.02);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: rgba(255,255,255,0.2);
    font-size: 0.8rem;
    letter-spacing: 0.05em;
  }

  .proj-tag {
    transition: border-color 0.2s, background 0.2s, color 0.2s;
    cursor: default;
  }
  .proj-tag:hover {
    border-color: rgba(251,191,36,0.35);
    background: rgba(251,191,36,0.07);
    color: #fbbf24;
  }

  .proj-btn-primary {
    position: relative;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
  }
  .proj-btn-primary::after {
    content:'';
    position:absolute;
    inset:0;
    background:linear-gradient(135deg,rgba(255,255,255,0.18) 0%,transparent 60%);
    pointer-events:none;
  }
  .proj-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(251,191,36,0.3);
    opacity: 0.92;
  }

  .proj-btn-ghost {
    transition: border-color 0.2s, background 0.2s, transform 0.2s;
  }
  .proj-btn-ghost:hover {
    border-color: rgba(251,191,36,0.35) !important;
    background: rgba(251,191,36,0.05);
    transform: translateY(-2px);
  }

  .proj-hire-btn {
    transition: border-color 0.25s, background 0.25s, transform 0.25s, box-shadow 0.25s;
  }
  .proj-hire-btn:hover {
    border-color: rgba(251,191,36,0.45);
    background: rgba(251,191,36,0.06);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(251,191,36,0.1);
  }

  .proj-grid-dots {
    background-image: radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .proj-noise {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
    background-repeat: repeat;
    background-size: 128px 128px;
  }

  .proj-orb {
    animation: proj-orbDrift 14s ease-in-out infinite;
  }

  .proj-section-number {
    font-family: 'Syne', sans-serif;
    font-size: 5rem;
    font-weight: 800;
    line-height: 1;
    color: rgba(251,191,36,0.05);
    position: absolute;
    top: -1rem;
    right: 0;
    pointer-events: none;
    user-select: none;
  }

  .proj-feature-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #fbbf24;
    flex-shrink: 0;
    margin-top: 6px;
    opacity: 0.8;
  }
`;
if (!document.head.querySelector("[data-projects-style]")) {
  styleTag.setAttribute("data-projects-style", "1");
  document.head.appendChild(styleTag);
}

function useScrollReveal(ref, delay = 0) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, delay]);
}

function ProjectCard({ p, index }) {
  const cardRef = useRef(null);
  useScrollReveal(cardRef, index * 120);
  const hasLinks = Boolean(p.live) && Boolean(p.github);
  const isShipped = p.status === "Shipped";

  return (
    <div
      ref={cardRef}
      className={`proj-reveal proj-glass rounded-3xl p-6 shadow-2xl relative overflow-hidden flex flex-col ${isShipped ? "proj-shipped-card" : ""}`}
    >
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: isShipped
          ? "linear-gradient(90deg,transparent,rgba(251,191,36,0.45),transparent)"
          : "linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)" }} />

      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-neutral-500 uppercase tracking-widest">Project</span>
        <span className={`rounded-full px-3 py-1 text-xs font-medium border ${
          isShipped
            ? "bg-amber-400/10 text-amber-300 border-amber-400/20"
            : "bg-white/5 text-neutral-400 border-white/10"
        }`}>
          {p.status}
        </span>
      </div>

      {/* Image / Placeholder */}
      {p.image ? (
        <div className="proj-img-wrap mt-4 h-40">
          <img src={p.image} alt={`${p.title} screenshot`} className="h-40 object-cover" loading="lazy" />
        </div>
      ) : (
        <div className="proj-placeholder mt-4 h-40">
          <span style={{ fontSize: "1.4rem", opacity: 0.3 }}>🚧</span>
          <span>Screenshot coming soon</span>
        </div>
      )}

      {/* Title */}
      <h3 className="mt-5 text-xl font-bold text-white">{p.title}</h3>

      {/* Description */}
      <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{p.description}</p>

      {/* Stack tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((t) => (
          <span key={t} className="proj-tag rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-400">
            {t}
          </span>
        ))}
      </div>

      {/* Features */}
      <ul className="mt-4 space-y-2 flex-1">
        {p.features.slice(0, 3).map((f) => (
          <li key={f} className="flex gap-2 items-start text-sm text-neutral-400">
            <span className="proj-feature-dot" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-6 flex flex-wrap gap-3">
        {hasLinks ? (
          <>
            <a href={p.live} target="_blank" rel="noreferrer"
              className="proj-btn-primary rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-neutral-950">
              Live Demo ↗
            </a>
            <a href={p.github} target="_blank" rel="noreferrer"
              className="proj-btn-ghost rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-300">
              GitHub
            </a>
          </>
        ) : (
          <span className="text-xs text-neutral-600 italic">
            Links will be added when this project is shipped.
          </span>
        )}
      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent)" }} />
    </div>
  );
}

export default function Projects() {
  const headerRef  = useRef(null);
  const subRef     = useRef(null);

  useScrollReveal(headerRef, 0);
  useScrollReveal(subRef, 120);

  return (
    <section id="projects" className="projects-root bg-neutral-950 text-white px-6 py-24 relative overflow-hidden">
      {/* Background */}
      <div className="proj-grid-dots absolute inset-0 pointer-events-none" />
      <div className="proj-noise absolute inset-0 pointer-events-none" />
      <div className="proj-orb absolute top-[-80px] right-[-60px] w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(251,191,36,0.07) 0%,transparent 70%)" }} />

      <div className="mx-auto max-w-6xl relative">

        {/* Section header */}
        <div className="flex items-end justify-between gap-6 flex-wrap relative">
          <div ref={headerRef} className="proj-header-reveal">
            <div className="flex items-center gap-3 mb-3">
              <div style={{ width:"2.5rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px" }} />
              <p className="text-xs text-amber-400 uppercase tracking-widest font-medium">Work</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              Projects
            </h2>
            <p className="mt-3 max-w-lg text-neutral-400 text-sm leading-relaxed">
              Selected React projects focused on clean UI, responsive layouts, and solid component structure.
            </p>
          </div>

          <div ref={subRef} className="proj-header-reveal">
            <a href="#contact"
              className="proj-hire-btn rounded-xl border border-white/10 px-6 py-3 text-sm text-neutral-300 inline-block">
              Hire me ↗
            </a>
          </div>

          <span className="proj-section-number select-none">02</span>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}