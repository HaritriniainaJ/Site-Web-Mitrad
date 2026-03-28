import { Link } from "react-router-dom";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/mitradgroup",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: "https://t.me/MITradGroup",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M21.93 3.12a1.5 1.5 0 0 0-1.54-.21L2.89 10.13a1.5 1.5 0 0 0 .1 2.79l3.82 1.28 1.84 5.54a1 1 0 0 0 1.7.38l2.3-2.3 4.38 3.22a1.5 1.5 0 0 0 2.34-1l2.63-15a1.5 1.5 0 0 0-.07-.92zM10 15.8l-1-3.2 7.08-6.61L10 15.8zm1.3 2.4-.7-2.1 1.1-1.1 1.18.87-1.58 2.33zm6.9.1-4.7-3.46 5.1-9.63-1.7 13.4-.7-.31z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@mitrad.academy?_r=1&_t=ZS-94EtmZtuSWL",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
      </svg>
    ),
  },
];

const Footer = () => (
  <footer className="border-t border-white/[0.06] bg-secondary/20 py-16 px-4">
    <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Col 1 — Brand + socials */}
      <div>
        <div className="flex items-center mb-4">
          <span className="font-display text-xl font-bold text-foreground">MITrad</span>
          <span className="font-display text-xl font-bold text-primary">Academy</span>
        </div>
        <p className="text-sm text-muted-foreground mb-5">L'academy qui part de tes problèmes.</p>

        {/* Icônes sociales avec glow bleu */}
        <div className="flex gap-3">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 group"
              style={{
                background: "rgba(59,130,246,0.08)",
                border: "1px solid rgba(59,130,246,0.2)",
                color: "rgba(59,130,246,0.7)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(59,130,246,0.18)";
                el.style.borderColor = "rgba(59,130,246,0.5)";
                el.style.color = "rgb(96,165,250)";
                el.style.boxShadow = "0 0 16px rgba(59,130,246,0.35), 0 0 32px rgba(59,130,246,0.15)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(59,130,246,0.08)";
                el.style.borderColor = "rgba(59,130,246,0.2)";
                el.style.color = "rgba(59,130,246,0.7)";
                el.style.boxShadow = "none";
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Col 2 — Navigation */}
      <div>
        <h4 className="font-display font-bold text-sm mb-4">Navigation</h4>
        <ul className="space-y-2">
          {["Accueil", "Offres", "Roadmap", "Programmes", "Ressources", "FAQ"].map((l) => (
            <li key={l}>
              <a
                href={`/#${l.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 3 — Programmes */}
      <div>
        <h4 className="font-display font-bold text-sm mb-4">Programmes</h4>
        <ul className="space-y-2">
          {["Free", "Entry", "Academy", "Academy-DOM"].map((p) => (
            <li key={p}>
              <a href="#offres" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {p}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 4 — Contact */}
      <div>
        <h4 className="font-display font-bold text-sm mb-4">Contact</h4>
        <a
          href="https://www.facebook.com/mitradgroup"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-glow text-xs py-2 px-4 inline-flex items-center gap-2 mb-4"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
          Nous contacter sur Facebook
        </a>
        <ul className="space-y-2">
          <li>
            <Link to="/avertissement" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Avertissement Trading
            </Link>
          </li>
        </ul>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/[0.06] text-center">
      <p className="text-xs text-muted-foreground">
        © 2025 MITrad Academy — Tous droits réservés |{" "}
        <Link to="/avertissement" className="hover:text-foreground transition-colors">
          Avertissement Trading
        </Link>
      </p>
    </div>
  </footer>
);

export default Footer;