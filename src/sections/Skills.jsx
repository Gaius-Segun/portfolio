import { useEffect, useRef } from "react";

const groups = [
  {
    title: "Frontend",
    description: "Core technologies I use to build user interfaces.",
    icon: "⚛️",
    items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Engineering",
    description: "Practices I focus on when building scalable UI.",
    icon: "🧩",
    items: [
      "Component Architecture",
      "Responsive Design",
      "UI State Handling",
      "REST APIs",
    ],
  },
  {
    title: "Tools",
    description: "Development tools used in my workflow.",
    icon: "🛠️",
    items: ["Git", "GitHub", "VS Code", "Vite"],
  },
];

const styleTag = document.createElement("style");
styleTag.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  .skills-root * { font-family: 'DM Sans', sans-serif; }
  .skills-root h2, .skills-root h3 { font-family: 'Syne', sans-serif; }

  @keyframes sk-fadeUp {
    from { opacity: 0; transform: translateY(36px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes sk-orbDrift {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(-30px,20px) scale(1.06); }
  }
  @keyframes sk-tagPop {
    from { opacity: 0; transform: scale(0.85) translateY(6px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes sk-borderGlow {
    0%,100% { border-color: rgba(255,255,255,0.08); }
    50%      { border-color: rgba(251,191,36,0.18); }
  }
  @keyframes sk-lineGrow {
    from { width: 0; }
    to   { width: 2.5rem; }
  }
  @keyframes sk-iconBounce {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-4px); }
  }

  /* scroll reveal */
  .sk-reveal {
    opacity: 0;
    transform: translateY(36px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .sk-reveal.visible { opacity: 1; transform: translateY(0); }

  .sk-header-reveal {
    opacity: 0;
    transform: translateY(22px);
    transition: opacity 0.6s cubic-bezier(.22,1,.36,1), transform 0.6s cubic-bezier(.22,1,.36,1);
  }
  .sk-header-reveal.visible { opacity: 1; transform: translateY(0); }

  /* card */
  .sk-card {
    background: rgba(255,255,255,0.035);
    border: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    transition: border-color 0.35s, box-shadow 0.35s, transform 0.35s;
    position: relative;
    overflow: hidden;
  }
  .sk-card:hover {
    border-color: rgba(251,191,36,0.28);
    box-shadow: 0 16px 48px rgba(251,191,36,0.08), 0 2px 16px rgba(0,0,0,0.45);
    transform: translateY(-5px);
  }
  .sk-card:hover .sk-card-icon {
    animation: sk-iconBounce 0.6s ease;
  }
  .sk-card:hover .sk-top-line {
    opacity: 1;
  }

  .sk-top-line {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(251,191,36,0.5), transparent);
    opacity: 0;
    transition: opacity 0.35s;
  }

  /* tags */
  .sk-tag {
    display: inline-block;
    border: 1px solid rgba(255,255,255,0.09);
    background: rgba(255,255,255,0.04);
    border-radius: 9999px;
    padding: 3px 12px;
    font-size: 0.72rem;
    color: rgba(255,255,255,0.55);
    transition: border-color 0.22s, background 0.22s, color 0.22s, transform 0.22s;
    cursor: default;
  }
  .sk-tag:hover {
    border-color: rgba(251,191,36,0.4);
    background: rgba(251,191,36,0.07);
    color: #fbbf24;
    transform: translateY(-1px);
  }

  /* when card is visible, stagger tags in */
  .sk-card.visible .sk-tag {
    animation: sk-tagPop 0.4s cubic-bezier(.22,1,.36,1) both;
  }

  /* background */
  .sk-grid-dots {
    background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .sk-noise {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    background-repeat: repeat;
    background-size: 128px;
  }
  .sk-orb { animation: sk-orbDrift 16s ease-in-out infinite; }

  .sk-section-number {
    font-family: 'Syne', sans-serif;
    font-size: 5rem;
    font-weight: 800;
    color: rgba(251,191,36,0.04);
    position: absolute;
    top: -1rem;
    right: 0;
    pointer-events: none;
    user-select: none;
    line-height: 1;
  }

  .sk-divider {
    width: 2.5rem;
    height: 2px;
    background: linear-gradient(90deg, #fbbf24, transparent);
    border-radius: 2px;
    animation: sk-lineGrow 0.7s cubic-bezier(.22,1,.36,1) both;
  }
`;
if (!document.head.querySelector("[data-skills-style]")) {
  styleTag.setAttribute("data-skills-style", "1");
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

function SkillCard({ g, index }) {
  const ref = useRef(null);
  useScrollReveal(ref, index * 130);

  return (
    <div ref={ref} className="sk-card sk-reveal rounded-3xl p-6 shadow-2xl">
      <div className="sk-top-line" />

      {/* Icon + title row */}
      <div className="flex items-center gap-3 mb-3">
        <span className="sk-card-icon text-2xl">{g.icon}</span>
        <h3 className="text-lg font-bold text-white tracking-tight">{g.title}</h3>
      </div>

      {/* Amber accent line */}
      <div style={{ width:"2rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px", marginBottom:"12px" }} />

      <p className="text-sm text-neutral-500 leading-relaxed">{g.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {g.items.map((item, i) => (
          <span
            key={item}
            className="sk-tag"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const headerRef = useRef(null);
  useScrollReveal(headerRef, 0);

  return (
    <section id="skills" className="skills-root bg-neutral-950 text-white px-6 py-24 relative overflow-hidden">
      {/* Background layers */}
      <div className="sk-grid-dots absolute inset-0 pointer-events-none" />
      <div className="sk-noise absolute inset-0 pointer-events-none" />
      <div className="sk-orb absolute bottom-[-60px] left-[-80px] w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(251,191,36,0.07) 0%,transparent 70%)" }} />

      <div className="mx-auto max-w-6xl relative">

        {/* Header */}
        <div ref={headerRef} className="sk-header-reveal relative">
          <div className="flex items-center gap-3 mb-3">
            <div className="sk-divider" />
            <p className="text-xs text-amber-400 uppercase tracking-widest font-medium">Core</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Skills & Technologies
          </h2>
          <p className="mt-3 max-w-lg text-neutral-400 text-sm leading-relaxed">
            Technologies and engineering practices I use to build clean,
            maintainable React interfaces.
          </p>
          <span className="sk-section-number">03</span>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <SkillCard key={g.title} g={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}