import { useEffect, useRef } from "react";

const CONTACT = {
  email: "gaiussegun37@gmail.com",
  whatsapp: "https://wa.me/2348112579057",
  github: "https://github.com/Gaius-Segun",
  linkedin: "https://www.linkedin.com/in/gaius-segun-a77084306",
  resume: "/Emmanuel_Gaius_Omeiza_CV.pdf",
};

// ── SVG Icons ──────────────────────────────────────────────────────────────
const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="3"/>
    <polyline points="2,4 12,13 22,4"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const ResumeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14,2 14,8 20,8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10,9 9,9 8,9"/>
  </svg>
);

// ── Styles ─────────────────────────────────────────────────────────────────
const styleTag = document.createElement("style");
styleTag.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

  .ct-root * { font-family: 'DM Sans', sans-serif; }
  .ct-root h2, .ct-root h3 { font-family: 'Syne', sans-serif; }

  @keyframes ct-fadeUp {
    from { opacity:0; transform:translateY(36px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes ct-slideLeft {
    from { opacity:0; transform:translateX(-28px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes ct-slideRight {
    from { opacity:0; transform:translateX(28px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes ct-orbDrift {
    0%,100% { transform:translate(0,0) scale(1); }
    50%      { transform:translate(-20px,25px) scale(1.05); }
  }
  @keyframes ct-footerFade {
    from { opacity:0; transform:translateY(12px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes ct-heartbeat {
    0%,100% { transform:scale(1); }
    25%      { transform:scale(1.25); }
    50%      { transform:scale(1); }
    75%      { transform:scale(1.15); }
  }

  .ct-reveal {
    opacity:0; transform:translateY(32px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .ct-reveal.visible { opacity:1; transform:translateY(0); }

  .ct-reveal-left {
    opacity:0; transform:translateX(-28px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .ct-reveal-left.visible { opacity:1; transform:translateX(0); }

  .ct-reveal-right {
    opacity:0; transform:translateX(28px);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .ct-reveal-right.visible { opacity:1; transform:translateX(0); }

  .ct-footer-reveal {
    opacity:0; transform:translateY(12px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .ct-footer-reveal.visible { opacity:1; transform:translateY(0); }

  /* glass */
  .ct-glass {
    background: rgba(255,255,255,0.035);
    border: 1px solid rgba(255,255,255,0.08);
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
    transition: border-color 0.35s, box-shadow 0.35s, transform 0.35s;
    position: relative; overflow: hidden;
  }
  .ct-glass:hover {
    border-color: rgba(251,191,36,0.22);
    box-shadow: 0 16px 48px rgba(251,191,36,0.07), 0 2px 16px rgba(0,0,0,0.45);
    transform: translateY(-4px);
  }
  .ct-glass .ct-top-line {
    position:absolute; top:0; left:0; right:0; height:1px;
    background:linear-gradient(90deg,transparent,rgba(251,191,36,0.45),transparent);
    opacity:0; transition:opacity 0.35s;
  }
  .ct-glass:hover .ct-top-line { opacity:1; }

  /* inner contact rows */
  .ct-row {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 16px;
    transition: border-color 0.3s, background 0.3s;
  }
  .ct-row:hover {
    border-color: rgba(251,191,36,0.2);
    background: rgba(251,191,36,0.03);
  }

  /* primary button */
  .ct-btn-primary {
    position:relative; overflow:hidden;
    transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
    display:inline-flex; align-items:center; gap:8px;
  }
  .ct-btn-primary::after {
    content:''; position:absolute; inset:0;
    background:linear-gradient(135deg,rgba(255,255,255,0.18) 0%,transparent 60%);
    pointer-events:none;
  }
  .ct-btn-primary:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(251,191,36,0.3); opacity:0.92; }

  /* ghost link rows */
  .ct-link-row {
    display:flex; align-items:center; justify-content:space-between;
    padding: 14px 16px;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.03);
    color: rgba(255,255,255,0.6);
    font-size: 0.88rem;
    transition: border-color 0.25s, background 0.25s, color 0.25s, transform 0.25s;
    text-decoration: none;
  }
  .ct-link-row:hover {
    border-color: rgba(251,191,36,0.3);
    background: rgba(251,191,36,0.05);
    color: #fff;
    transform: translateX(4px);
  }
  .ct-link-row-icon {
    display:flex; align-items:center; gap:10px;
  }
  .ct-link-arrow {
    opacity:0.4;
    transition: opacity 0.25s, transform 0.25s;
  }
  .ct-link-row:hover .ct-link-arrow {
    opacity:1; transform:translateX(3px);
  }

  /* resume row special */
  .ct-link-row-resume {
    border-color: rgba(251,191,36,0.2);
    background: rgba(251,191,36,0.06);
    color: #fbbf24;
  }
  .ct-link-row-resume:hover {
    border-color: rgba(251,191,36,0.5);
    background: rgba(251,191,36,0.1);
    color: #fef3c7;
    transform: translateX(4px);
  }

  /* footer */
  .ct-footer {
    border-top: 1px solid rgba(255,255,255,0.06);
    padding-top: 24px;
    display:flex; flex-wrap:wrap; align-items:center;
    justify-content:space-between; gap:12px;
  }
  .ct-heart { display:inline-block; animation: ct-heartbeat 2.4s ease-in-out infinite; color:#fbbf24; }

  /* bg */
  .ct-grid-dots {
    background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
    background-size: 28px 28px;
  }
  .ct-noise {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    background-repeat:repeat; background-size:128px;
  }
  .ct-orb { animation: ct-orbDrift 17s ease-in-out infinite; }

  .ct-section-number {
    font-family:'Syne',sans-serif; font-size:5rem; font-weight:800;
    color:rgba(251,191,36,0.04); position:absolute; top:-1rem; right:0;
    pointer-events:none; user-select:none; line-height:1;
  }

  .ct-label {
    font-size:0.65rem; text-transform:uppercase; letter-spacing:0.12em; color:rgba(255,255,255,0.3);
  }
  .ct-value {
    font-size:0.88rem; color:rgba(255,255,255,0.7); margin-top:2px;
  }
`;
if (!document.head.querySelector("[data-contact-style]")) {
  styleTag.setAttribute("data-contact-style", "1");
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
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, delay]);
}

export default function Contact() {
  const hasResume = true;

  const headerRef  = useRef(null);
  const reachRef   = useRef(null);
  const linksRef   = useRef(null);
  const footerRef  = useRef(null);

  useScrollReveal(headerRef, 0);
  useScrollReveal(reachRef,  150);
  useScrollReveal(linksRef,  280);
  useScrollReveal(footerRef, 400);

  return (
    <section id="contact" className="ct-root bg-neutral-950 text-white px-6 py-24 relative overflow-hidden">
      {/* Background */}
      <div className="ct-grid-dots absolute inset-0 pointer-events-none" />
      <div className="ct-noise absolute inset-0 pointer-events-none" />
      <div className="ct-orb absolute top-[-60px] right-[-80px] w-80 h-80 rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle,rgba(251,191,36,0.08) 0%,transparent 70%)" }} />
      <div className="ct-orb absolute bottom-20 left-[-60px] w-64 h-64 rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle,rgba(251,191,36,0.05) 0%,transparent 70%)", animationDelay:"5s" }} />

      <div className="mx-auto max-w-6xl relative">

        {/* Header */}
        <div ref={headerRef} className="ct-reveal relative">
          <div className="flex items-center gap-3 mb-3">
            <div style={{ width:"2.5rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px" }} />
            <p className="text-xs text-amber-400 uppercase tracking-widest font-medium">Contact</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Let's build something</h2>
          <p className="mt-3 max-w-lg text-neutral-400 text-sm leading-relaxed">
            If you want a clean React UI that's responsive, structured, and easy to maintain, reach out.
          </p>
          <span className="ct-section-number">05</span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {/* Reach me — slides from left */}
          <div ref={reachRef} className="ct-reveal-left ct-glass rounded-3xl p-6 shadow-2xl">
            <div className="ct-top-line" />

            <div className="flex items-center gap-2 mb-5">
              <span style={{ fontSize:"1.1rem" }}>📬</span>
              <h3 className="text-lg font-bold text-white tracking-tight">Reach me</h3>
            </div>
            <div style={{ width:"2rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px", marginBottom:"18px" }} />

            <div className="space-y-4">
              {/* Email row */}
              <div className="ct-row">
                <div className="flex items-center gap-2 text-amber-400 mb-2">
                  <EmailIcon />
                  <p className="ct-label" style={{ color:"rgba(251,191,36,0.7)" }}>Email</p>
                </div>
                <p className="ct-value">{CONTACT.email}</p>
                <a href={`mailto:${CONTACT.email}`}
                  className="ct-btn-primary mt-3 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-neutral-950">
                  <EmailIcon />
                  Send an email
                </a>
              </div>

              {/* WhatsApp row */}
              <div className="ct-row">
                <div className="flex items-center gap-2 mb-2" style={{ color:"#25d366" }}>
                  <WhatsAppIcon />
                  <p className="ct-label" style={{ color:"rgba(37,211,102,0.8)" }}>WhatsApp</p>
                </div>
                <p className="ct-value">+234 811 257 9057</p>
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm transition"
                  style={{ borderColor:"rgba(37,211,102,0.25)", color:"rgba(37,211,102,0.9)", background:"rgba(37,211,102,0.05)" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(37,211,102,0.5)"; e.currentTarget.style.background="rgba(37,211,102,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(37,211,102,0.25)"; e.currentTarget.style.background="rgba(37,211,102,0.05)"; }}>
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Links — slides from right */}
          <div ref={linksRef} className="ct-reveal-right ct-glass rounded-3xl p-6 shadow-2xl">
            <div className="ct-top-line" />

            <div className="flex items-center gap-2 mb-5">
              <span style={{ fontSize:"1.1rem" }}>🔗</span>
              <h3 className="text-lg font-bold text-white tracking-tight">Links</h3>
            </div>
            <div style={{ width:"2rem", height:"2px", background:"linear-gradient(90deg,#fbbf24,transparent)", borderRadius:"2px", marginBottom:"18px" }} />

            <div className="space-y-3">
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="ct-link-row">
                <span className="ct-link-row-icon">
                  <span style={{ color:"rgba(255,255,255,0.7)" }}><GitHubIcon /></span>
                  <span>GitHub</span>
                </span>
                <span className="ct-link-arrow">→</span>
              </a>

              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="ct-link-row">
                <span className="ct-link-row-icon">
                  <span style={{ color:"#0a66c2" }}><LinkedInIcon /></span>
                  <span>LinkedIn</span>
                </span>
                <span className="ct-link-arrow">→</span>
              </a>

              {hasResume ? (
                <a href={CONTACT.resume} target="_blank" rel="noreferrer" className="ct-link-row ct-link-row-resume">
                  <span className="ct-link-row-icon">
                    <ResumeIcon />
                    <span>Resume (PDF)</span>
                  </span>
                  <span className="ct-link-arrow">→</span>
                </a>
              ) : (
                <p className="text-sm text-neutral-500 px-2">
                  Resume: upload PDF to <span className="text-neutral-300">/public</span> to enable.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div ref={footerRef} className="ct-footer-reveal ct-footer mt-12">
          <p className="text-xs text-neutral-600">
            © {new Date().getFullYear()} Emmanuel Gaius — Built with React + Tailwind
          </p>
          <p className="text-xs text-neutral-600 flex items-center gap-1">
            Made with <span className="ct-heart">♥</span> in Nigeria
          </p>
        </div>

      </div>
    </section>
  );
}