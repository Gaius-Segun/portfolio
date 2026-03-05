import { useEffect, useState, useRef } from "react";

const navLinks = [
  { label: "Home",     href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills" },
  { label: "About",    href: "#about" },
  { label: "Contact",  href: "#contact" },
];

const externalLinks = [
  { label: "GitHub",   href: "https://github.com/Gaius-Segun" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gaius-segun-a77084306" },
];

const styleTag = document.createElement("style");
styleTag.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  .nb-root * { font-family: 'DM Sans', sans-serif; }
  .nb-root .nb-brand { font-family: 'Syne', sans-serif; }

  @keyframes nb-slideDown {
    from { opacity: 0; transform: translateY(-12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes nb-menuOpen {
    from { opacity: 0; transform: translateY(-8px) scaleY(0.96); }
    to   { opacity: 1; transform: translateY(0) scaleY(1); }
  }
  @keyframes nb-indicatorSlide {
    from { opacity: 0; transform: scaleX(0); }
    to   { opacity: 1; transform: scaleX(1); }
  }
  @keyframes nb-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }

  /* entrance */
  .nb-enter { animation: nb-slideDown 0.6s cubic-bezier(.22,1,.36,1) both; }

  /* glass bar */
  .nb-bar {
    background: rgba(10,10,10,0.75);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    backdrop-filter: blur(24px) saturate(1.4);
    -webkit-backdrop-filter: blur(24px) saturate(1.4);
    transition: background 0.3s, box-shadow 0.3s;
  }
  .nb-bar.scrolled {
    background: rgba(6,6,6,0.92);
    box-shadow: 0 4px 32px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.05);
  }

  /* brand */
  .nb-brand {
    font-weight: 700;
    font-size: 1rem;
    letter-spacing: -0.02em;
    color: #fff;
    text-decoration: none;
    transition: opacity 0.2s;
  }
  .nb-brand:hover { opacity: 0.85; }
  .nb-brand-dot {
    background: linear-gradient(90deg, #fbbf24, #f59e0b);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: nb-shimmer 3s linear infinite;
  }

  /* nav links */
  .nb-link {
    position: relative;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.45);
    text-decoration: none;
    padding: 4px 2px;
    transition: color 0.2s;
    letter-spacing: 0.01em;
  }
  .nb-link::after {
    content: '';
    position: absolute;
    bottom: -2px; left: 0;
    width: 100%; height: 1.5px;
    background: #fbbf24;
    border-radius: 2px;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.25s cubic-bezier(.22,1,.36,1);
  }
  .nb-link:hover { color: rgba(255,255,255,0.9); }
  .nb-link:hover::after { transform: scaleX(1); }
  .nb-link.active { color: #fff; }
  .nb-link.active::after { transform: scaleX(1); }

  /* external ghost buttons */
  .nb-ghost {
    font-size: 0.78rem;
    padding: 6px 14px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.5);
    text-decoration: none;
    transition: border-color 0.22s, color 0.22s, background 0.22s, transform 0.22s;
    background: rgba(255,255,255,0.03);
  }
  .nb-ghost:hover {
    border-color: rgba(251,191,36,0.35);
    color: #fff;
    background: rgba(251,191,36,0.05);
    transform: translateY(-1px);
  }

  /* hire me button */
  .nb-hire {
    font-size: 0.78rem;
    padding: 6px 16px;
    border-radius: 10px;
    background: #fbbf24;
    color: #0a0a0a;
    font-weight: 700;
    text-decoration: none;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
    letter-spacing: 0.01em;
  }
  .nb-hire::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 60%);
    pointer-events: none;
  }
  .nb-hire:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(251,191,36,0.35);
    opacity: 0.92;
  }

  /* hamburger icon */
  .nb-burger {
    width: 36px; height: 36px;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 5px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.09);
    background: rgba(255,255,255,0.04);
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
  }
  .nb-burger:hover {
    border-color: rgba(251,191,36,0.3);
    background: rgba(251,191,36,0.05);
  }
  .nb-burger-line {
    width: 16px; height: 1.5px;
    background: rgba(255,255,255,0.7);
    border-radius: 2px;
    transition: transform 0.3s cubic-bezier(.22,1,.36,1), opacity 0.3s, width 0.3s;
    transform-origin: center;
  }
  .nb-burger.is-open .nb-burger-line:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
  .nb-burger.is-open .nb-burger-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .nb-burger.is-open .nb-burger-line:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

  /* mobile drawer */
  .nb-drawer {
    border-top: 1px solid rgba(255,255,255,0.06);
    background: rgba(6,6,6,0.96);
    backdrop-filter: blur(28px);
    -webkit-backdrop-filter: blur(28px);
    transform-origin: top;
    animation: nb-menuOpen 0.3s cubic-bezier(.22,1,.36,1) both;
  }

  .nb-mob-link {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.03);
    color: rgba(255,255,255,0.55);
    font-size: 0.88rem;
    text-decoration: none;
    transition: border-color 0.22s, background 0.22s, color 0.22s;
  }
  .nb-mob-link:hover, .nb-mob-link.active {
    border-color: rgba(251,191,36,0.25);
    background: rgba(251,191,36,0.05);
    color: #fff;
  }
  .nb-mob-link.active .nb-mob-dot { background: #fbbf24; }
  .nb-mob-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: rgba(255,255,255,0.2);
    transition: background 0.22s;
  }

  .nb-mob-ext {
    display: flex; align-items: center; gap: 8px;
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.03);
    color: rgba(255,255,255,0.45);
    font-size: 0.82rem;
    text-decoration: none;
    transition: border-color 0.22s, background 0.22s, color 0.22s;
  }
  .nb-mob-ext:hover {
    border-color: rgba(251,191,36,0.25);
    background: rgba(251,191,36,0.04);
    color: rgba(255,255,255,0.8);
  }

  .nb-mob-hire {
    display: block; text-align: center;
    padding: 13px 16px;
    border-radius: 12px;
    background: #fbbf24;
    color: #0a0a0a;
    font-weight: 700;
    font-size: 0.88rem;
    text-decoration: none;
    position: relative; overflow: hidden;
    transition: opacity 0.2s, transform 0.2s;
  }
  .nb-mob-hire::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%);
    pointer-events: none;
  }
  .nb-mob-hire:hover { opacity: 0.9; transform: scale(0.99); }

  /* scroll progress bar */
  .nb-progress {
    position: absolute;
    bottom: 0; left: 0;
    height: 1.5px;
    background: linear-gradient(90deg, #fbbf24, #f59e0b);
    border-radius: 0 2px 2px 0;
    transition: width 0.1s linear;
    box-shadow: 0 0 8px rgba(251,191,36,0.5);
  }
`;
if (!document.head.querySelector("[data-navbar-style]")) {
  styleTag.setAttribute("data-navbar-style", "1");
  document.head.appendChild(styleTag);
}

export default function Navbar() {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive]     = useState("#home");

  // scroll state + progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 20);
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // active section tracking
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // close on hash change
  useEffect(() => {
    const onHashChange = () => setOpen(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <header className={`nb-root nb-bar fixed top-0 left-0 right-0 z-50 nb-enter${scrolled ? " scrolled" : ""}`}>
      {/* Scroll progress */}
      <div className="nb-progress" style={{ width: `${progress}%` }} />

      <div className="mx-auto max-w-6xl px-6 py-3.5 flex items-center justify-between">

        {/* Brand */}
        <a href="#home" className="nb-brand">
          Portfolio<span className="nb-brand-dot">.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}
              className={`nb-link${active === l.href ? " active" : ""}`}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2">
          {externalLinks.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="nb-ghost">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nb-hire">Hire Me</a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`nb-burger md:hidden${open ? " is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="nb-burger-line" />
          <span className="nb-burger-line" />
          <span className="nb-burger-line" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="nb-drawer md:hidden">
          <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-2">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}
                className={`nb-mob-link${active === l.href ? " active" : ""}`}
                onClick={() => setOpen(false)}>
                <span>{l.label}</span>
                <span className="nb-mob-dot" />
              </a>
            ))}

            <div className="mt-2 pt-3 flex flex-col gap-2"
              style={{ borderTop:"1px solid rgba(255,255,255,0.06)" }}>
              {externalLinks.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="nb-mob-ext">
                  {l.label} ↗
                </a>
              ))}
              <a href="#contact" className="nb-mob-hire" onClick={() => setOpen(false)}>
                Hire Me
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}