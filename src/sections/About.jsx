import { useEffect, useRef } from "react";

const styleTag = document.createElement("style");
styleTag.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  .about-root * { font-family: 'DM Sans', sans-serif; }
  .about-root h2, .about-root h3 { font-family: 'Syne', sans-serif; }

  @keyframes ab-fadeUp {
    from { opacity: 0; transform: translateY(36px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes ab-slideLeft {
    from { opacity: 0; transform: translateX(-28px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes ab-slideRight {
    from { opacity: 0; transform: translateX(28px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes ab-orbDrift {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(20px,-25px) scale(1.05); }
  }
  @keyframes ab-lineGrow {
    from { width: 0; }
    to   { width: 2.5rem; }
  }
  @keyframes ab-dotPulse {
    0%,100% { opacity: 0.7; transform: scale(1); }
    50%      { opacity: 1; transform: scale(1.4); }
  }
  @keyframes ab-listItem {
    from { opacity: 0; transform: translateX(-12px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .ab-reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .ab-reveal.visible { opacity: 1; transform: translateY(0); }

  .ab-reveal-left {
    opacity: 0;
    transform: translateX(-28px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .ab-reveal-left.visible { opacity: 1; transform: translateX(0); }

  .ab-reveal-right {
    opacity: 0;
    transform: translateX(28px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .ab-reveal-right.visible { opacity: 1; transform: translateX(0); }

  .ab-glass {
    background: rgba(255,255,255,0.035);
    border: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
    transition: border-color 0.35s, box-shadow 0.35s, transform 0.35s;
    position: relative;
    overflow: hidden;
  }
  .ab-glass:hover {
    border-color: rgba(251,191,36,0.22);
    box-shadow: 0 16px 48px rgba(251,191,36,0.07), 0 2px 16px rgba(0,0,0,0.45);
    transform: translateY(-4px);
  }
  .ab-glass .ab-top-line {
    position: absolute; top:0; left:0; right:0; height:1px;
    background: linear-gradient(90deg, transparent, rgba(251,191,36,0.4), transparent);
    opacity: 0; transition: opacity 0.35s;
  }
  .ab-glass:hover .ab-top-line { opacity: 1; }

  /* highlight on name */
  .ab-name-highlight {
    color: #fff;
    font-weight: 700;
    position: relative;
  }
  .ab-name-highlight::after {
    content: '';
    position: absolute;
    left: 0; bottom: 1px;
    width: 100%; height: 1px;
    background: rgba(251,191,36,0.5);
    border-radius: 2px;
  }

  /* list items */
  .ab-list-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid transparent;
    transition: border-color 0.25s, background 0.25s;
    cursor: default;
  }
  .ab-list-item:hover {
    border-color: rgba(251,191,36,0.18);
    background: rgba(251,191,36,0.04);
  }
  .ab-list-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #fbbf24;
    flex-shrink: 0;
    margin-top: 7px;
    animation: ab-dotPulse 3s ease-in-out infinite;
  }

  /* buttons */
  .ab-btn-primary {
    position: relative; overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
  }
  .ab-btn-primary::after {
    content:''; position:absolute; inset:0;
    background:linear-gradient(135deg,rgba(255,255,255,0.18) 0%,transparent 60%);
    pointer-events:none;
  }
  .ab-btn-primary:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(251,191,36,0.32); opacity:0.92; }

  .ab-btn-ghost {
    transition: border-color 0.22s, background 0.22s, transform 0.22s;
  }
  .ab-btn-ghost:hover {
    border-color: rgba(251,191,36,0.38) !important;
    background: rgba(251,191,36,0.05);
    transform: translateY(-2px);
  }

  /* paragraph style */
  .ab-para { color: rgba(255,255,255,0.45); line-height: 1.8; font-size: 0.9rem; }
  .ab-para + .ab-para { margin-top: 14px; }

  /* background */
  .ab-grid-dots {
    background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .ab-noise {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    background-repeat: repeat; background-size: 128px;
  }
  .ab-orb { animation: ab-orbDrift 18s ease-in-out infinite; }

  .ab-section-number {
    font-family: 'Syne', sans-serif;
    font-size: 5rem; font-weight: 800;
    color: rgba(251,191,36,0.04);
    position: absolute; top: -1rem; right: 0;
    pointer-events: none; user-select: none; line-height: 1;
  }

  /* quote accent on story card */
  .ab-quote-mark {
    font-family: 'Syne', sans-serif;
    font-size: 4rem;
    line-height: 1;
    color: rgba(251,191,36,0.12);
    position: absolute;
    top: 12px; left: 20px;
    pointer-events: none;
    user-select: none;
  }
`;
if (!document.head.querySelector("[data-about-style]")) {
  styleTag.setAttribute("data-about-style", "1");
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

export default function About() {
  const headerRef = useRef(null);
  const storyRef  = useRef(null);
  const targetRef = useRef(null);

  useScrollReveal(headerRef, 0);
  useScrollReveal(storyRef,  150);
  useScrollReveal(targetRef, 280);

  const lookingFor = [
    "Frontend roles (React.js) — remote or hybrid",
    "Product teams building real user-facing features",
    "Growth in UI architecture, performance, and best practices",
  ];

  return (
    <section id="about" className="about-root bg-neutral-950 text-white px-6 py-24 relative overflow-hidden">
      {/* Background */}
      <div className="ab-grid-dots absolute inset-0 pointer-events-none" />
      <div className="ab-noise absolute inset-0 pointer-events-none" />
      <div className="ab-orb absolute top-10 right-[-60px] w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(251,191,36,0.07) 0%,transparent 70%)" }} />
      <div className="ab-orb absolute bottom-[-40px] left-[-40px] w-60 h-60 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(251,191,36,0.05) 0%,transparent 70%)", animationDelay:"4s" }} />

      <div className="mx-auto max-w-6xl relative">

        {/* Header */}
        <div ref={headerRef} className="ab-reveal relative">
          <div className="flex items-center gap-3 mb-3">
            <div style={{ width:"2.5rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px" }} />
            <p className="text-xs text-amber-400 uppercase tracking-widest font-medium">About</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Who I am</h2>
          <span className="ab-section-number">04</span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {/* Story card — slides from left */}
          <div ref={storyRef} className="ab-reveal-left ab-glass rounded-3xl p-7 shadow-2xl">
            <div className="ab-top-line" />
            <span className="ab-quote-mark">"</span>

            <div className="relative z-10 pt-4">
              <p className="ab-para">
                I'm <span className="ab-name-highlight">Emmanuel Gaius Omeiza</span> — a React.js
                frontend developer who builds responsive interfaces, reusable component systems,
                and clean UI architecture.
              </p>
              <p className="ab-para">
                I've shipped projects like the{" "}
                <span style={{ color:"#fff", fontWeight:600 }}>Office Cafeteria System</span>,
                focusing on real UI state handling (loading/empty/error), clean layouts,
                and maintainable code.
              </p>
              <p className="ab-para">
                My goal is simple: build product-ready React apps that feel smooth, look polished,
                and are easy to extend.
              </p>
            </div>

            {/* Bottom decorative line */}
            <div className="mt-6 flex items-center gap-3">
              <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.05)" }} />
              <span style={{ fontSize:"0.65rem", color:"rgba(255,255,255,0.18)", letterSpacing:"0.12em", textTransform:"uppercase" }}>
                Emmanuel Gaius
              </span>
              <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.05)" }} />
            </div>
          </div>

          {/* Targets card — slides from right */}
          <div ref={targetRef} className="ab-reveal-right ab-glass rounded-3xl p-7 shadow-2xl flex flex-col">
            <div className="ab-top-line" />

            <div className="flex items-center gap-3 mb-5">
              <span style={{ fontSize:"1.2rem" }}>🎯</span>
              <h3 className="text-lg font-bold text-white tracking-tight">What I'm looking for</h3>
            </div>

            <div style={{ width:"2rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px", marginBottom:"16px" }} />

            <ul className="space-y-1 flex-1">
              {lookingFor.map((item, i) => (
                <li key={item} className="ab-list-item"
                  style={{ animationDelay:`${i * 0.08}s` }}>
                  <span className="ab-list-dot" style={{ animationDelay:`${i * 0.4}s` }} />
                  <span style={{ fontSize:"0.88rem", color:"rgba(255,255,255,0.55)", lineHeight:1.7 }}>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact"
                className="ab-btn-primary rounded-xl bg-amber-400 px-5 py-3 font-semibold text-neutral-950 text-sm">
                Let's talk
              </a>
              <a href="#projects"
                className="ab-btn-ghost rounded-xl border border-white/10 px-5 py-3 text-sm text-neutral-300">
                View projects
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}