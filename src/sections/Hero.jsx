import { useEffect, useRef, useState } from "react";
import cafeteriaScreenshot from "../assets/cafeteria-2.png.png";

const LINKS = {
  githubProfile: "https://github.com/Gaius-Segun",
  cafeteriaRepo: "https://github.com/Gaius-Segun/office-cafeteria-system",
  cafeteriaLive: "https://office-cafeteria-system.vercel.app",
  linkedin: "https://www.linkedin.com/in/gaius-segun-a77084306",
  resume: "/Emmanuel_Gaius_Omeiza_CV.pdf",
};

const styleTag = document.createElement("style");
styleTag.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  .hero-root * { font-family: 'DM Sans', sans-serif; }
  .hero-root h1, .hero-root h2 { font-family: 'Syne', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-24px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes cardReveal {
    from { opacity: 0; transform: translateY(40px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes glowPulse {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50%       { opacity: 0.8; transform: scale(1.08); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
  }
  @keyframes orb1 {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(40px,-30px) scale(1.1); }
    66%      { transform: translate(-20px, 20px) scale(0.95); }
  }
  @keyframes orb2 {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(-50px, 20px) scale(1.05); }
    66%      { transform: translate(30px,-40px) scale(0.9); }
  }
  @keyframes tagStagger {
    from { opacity: 0; transform: translateY(10px) scale(0.9); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes borderGlow {
    0%,100% { border-color: rgba(251,191,36,0.2); box-shadow: 0 0 0 0 rgba(251,191,36,0); }
    50%      { border-color: rgba(251,191,36,0.5); box-shadow: 0 0 20px 2px rgba(251,191,36,0.15); }
  }
  @keyframes lineGrow {
    from { width: 0; }
    to   { width: 3rem; }
  }

  .anim-fade-up   { animation: fadeUp    0.7s cubic-bezier(.22,1,.36,1) both; }
  .anim-fade-in   { animation: fadeIn    0.6s ease both; }
  .anim-slide-r   { animation: slideRight 0.6s cubic-bezier(.22,1,.36,1) both; }
  .anim-card      { animation: cardReveal 0.8s cubic-bezier(.22,1,.36,1) both; }
  .anim-float     { animation: float 5s ease-in-out infinite; }

  .d-100 { animation-delay: 0.1s; }
  .d-200 { animation-delay: 0.2s; }
  .d-300 { animation-delay: 0.3s; }
  .d-400 { animation-delay: 0.4s; }
  .d-500 { animation-delay: 0.5s; }
  .d-600 { animation-delay: 0.6s; }
  .d-700 { animation-delay: 0.7s; }
  .d-800 { animation-delay: 0.8s; }
  .d-900 { animation-delay: 0.9s; }

  .shimmer-text {
    display: inline-block;
    background: linear-gradient(90deg, #fbbf24 0%, #fef3c7 40%, #fbbf24 60%, #f59e0b 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: #fbbf24;
    animation: shimmer 3s linear infinite;
  }

  .glass-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.09);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
  }

  .glass-card-hover {
    transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
  }
  .glass-card-hover:hover {
    border-color: rgba(251,191,36,0.25);
    box-shadow: 0 8px 40px rgba(251,191,36,0.08), 0 2px 12px rgba(0,0,0,0.4);
    transform: translateY(-2px);
  }

  .btn-primary {
    position: relative;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
  }
  .btn-primary::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%);
    pointer-events: none;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(251,191,36,0.35);
    opacity: 0.93;
  }
  .btn-primary:active { transform: translateY(0); }

  .btn-ghost {
    transition: border-color 0.2s, background 0.2s, transform 0.2s;
  }
  .btn-ghost:hover {
    border-color: rgba(251,191,36,0.4) !important;
    background: rgba(251,191,36,0.05);
    transform: translateY(-2px);
  }

  .stat-card {
    transition: border-color 0.3s, background 0.3s, transform 0.3s;
    cursor: default;
  }
  .stat-card:hover {
    border-color: rgba(251,191,36,0.3);
    background: rgba(251,191,36,0.06);
    transform: translateY(-3px);
  }

  .tag-pill {
    transition: border-color 0.25s, background 0.25s, color 0.25s;
  }
  .tag-pill:hover {
    border-color: rgba(251,191,36,0.4);
    background: rgba(251,191,36,0.08);
    color: #fbbf24;
  }

  .featured-card {
    animation: borderGlow 4s ease-in-out infinite;
  }

  .noise-overlay {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    background-repeat: repeat;
    background-size: 128px 128px;
  }

  .grid-dots {
    background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px);
    background-size: 28px 28px;
  }

  .role-label {
    letter-spacing: 0.18em;
    font-size: 0.7rem;
    text-transform: uppercase;
  }

  .accent-line {
    display: inline-block;
    height: 2px;
    background: linear-gradient(90deg, #fbbf24, transparent);
    animation: lineGrow 0.8s cubic-bezier(.22,1,.36,1) 0.3s both;
    vertical-align: middle;
    margin-right: 10px;
    border-radius: 2px;
  }

  .orb-1 { animation: orb1 12s ease-in-out infinite; }
  .orb-2 { animation: orb2 15s ease-in-out infinite; }

  .screenshot-wrap {
    position: relative;
    overflow: hidden;
    border-radius: 14px;
  }
  .screenshot-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.5) 100%);
    pointer-events: none;
    border-radius: 14px;
  }
  .screenshot-wrap img {
    transition: transform 0.6s cubic-bezier(.22,1,.36,1);
  }
  .screenshot-wrap:hover img {
    transform: scale(1.03);
  }
`;
if (!document.head.querySelector("[data-hero-style]")) {
  styleTag.setAttribute("data-hero-style", "1");
  document.head.appendChild(styleTag);
}

export default function Hero() {
  const hasResume = true;

  return (
    <section
      id="home"
      className="hero-root min-h-screen bg-neutral-950 text-white flex items-center relative overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-dots opacity-100 pointer-events-none" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      {/* Ambient orbs */}
      <div className="orb-1 absolute top-[-120px] left-[-80px] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 70%)" }} />
      <div className="orb-2 absolute bottom-[-80px] right-[-60px] w-[360px] h-[360px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(251,191,36,0.07) 0%, transparent 70%)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[1px] pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(251,191,36,0.06), transparent)" }} />

      <div className="mx-auto w-full max-w-6xl px-6 py-20 relative z-10">
        <div className="grid items-center gap-12 md:grid-cols-2">

          {/* ── Left Column ── */}
          <div className="min-w-0">
            {/* Role label */}
            <div className="anim-slide-r d-100 flex items-center gap-2 mb-5">
              <span className="accent-line w-12" />
              <p className="role-label text-amber-400 tracking-widest font-medium">
                React.js Frontend Developer
              </p>
            </div>

            {/* Name */}
            <h1 className="anim-fade-up d-200 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight break-words w-full">
              Gaius<br />
              <span className="shimmer-text">Omeiza Emmanuel</span>
            </h1>

            {/* Divider */}
            <div className="anim-fade-in d-300 mt-5 flex items-center gap-3">
              <div style={{ width: "2.5rem", height: "2px", background: "linear-gradient(90deg,#fbbf24,transparent)", borderRadius: "2px" }} />
              <div style={{ width: "0.4rem", height: "0.4rem", background: "#fbbf24", borderRadius: "50%", opacity: 0.7 }} />
            </div>

            {/* Bio */}
            <p className="anim-fade-up d-300 mt-5 max-w-md text-neutral-400 leading-relaxed" style={{ fontSize: "0.97rem" }}>
              I build responsive, clean user interfaces with reusable component
              architecture and solid UI state handling.
            </p>

            {/* CTA buttons */}
            <div className="anim-fade-up d-400 mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="btn-primary rounded-xl bg-amber-400 px-6 py-3 font-semibold text-neutral-950 text-sm"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="btn-ghost rounded-xl border border-white/10 px-6 py-3 text-sm text-neutral-300"
              >
                Contact
              </a>
              {hasResume ? (
                <a
                  href={LINKS.resume}
                  className="btn-ghost rounded-xl border border-white/10 px-6 py-3 text-sm text-neutral-300"
                  target="_blank"
                  rel="noreferrer"
                >
                  Resume ↗
                </a>
              ) : (
                <a
                  href={LINKS.linkedin}
                  className="btn-ghost rounded-xl border border-white/10 px-6 py-3 text-sm text-neutral-300"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              )}
            </div>

            {/* Stat cards */}
            <div className="anim-fade-up d-500 mt-10 grid grid-cols-3 gap-3 max-w-md">
              {[
                { k: "Focus",    v: "React UI",   icon: "⚛️" },
                { k: "Strength", v: "Components", icon: "🧩" },
                { k: "Deploy",   v: "Vercel",     icon: "▲" },
              ].map((item) => (
                <div key={item.k} className="stat-card glass-card rounded-2xl px-4 py-3">
                  <p className="text-base mb-1">{item.icon}</p>
                  <p className="text-xs text-neutral-500 uppercase tracking-wider" style={{ letterSpacing: "0.1em" }}>{item.k}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{item.v}</p>
                </div>
              ))}
            </div>

            {/* Tag pills */}
            <div className="anim-fade-up d-600 mt-5 flex flex-wrap gap-2">
              {["Responsive UI", "Component Architecture", "REST APIs"].map((tag, i) => (
                <span
                  key={tag}
                  className="tag-pill rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-400 cursor-default"
                  style={{ animationDelay: `${0.6 + i * 0.08}s` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right Column — Featured Card ── */}
          <div className="anim-card d-400 anim-float flex justify-end">
            <div className="featured-card glass-card rounded-3xl p-6 shadow-2xl relative overflow-hidden w-full max-w-md">
              {/* Inner glow top */}
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(251,191,36,0.4), transparent)" }} />

              <div className="flex items-center justify-between">
                <p className="text-xs text-neutral-500 uppercase tracking-widest">Featured Project</p>
                <span
                  className="rounded-full px-3 py-1 text-xs font-medium text-amber-300"
                  style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)" }}
                >
                  React
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Office Cafeteria System
              </h2>

              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Ordering + dashboard UI with dynamic menu rendering and reusable components.
              </p>

              {/* Screenshot */}
              <div className="screenshot-wrap mt-5 border border-white/10">
                <img
                  src={cafeteriaScreenshot}
                  alt="Office Cafeteria System screenshot"
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Card buttons */}
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={LINKS.cafeteriaLive}
                  className="btn-primary rounded-xl px-4 py-2 text-sm font-medium text-white"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.1)" }}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo ↗
                </a>
                <a
                  href={LINKS.cafeteriaRepo}
                  className="btn-ghost rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-300"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div style={{ width: "1rem", height: "1px", background: "rgba(251,191,36,0.4)" }} />
                <p className="text-xs text-neutral-500">More projects below</p>
              </div>

              {/* Bottom inner glow */}
              <div className="absolute bottom-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}