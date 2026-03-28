import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ══════════════════════════  CONFIG  ═══════════════════════════════════════ */
const TELEGRAM_LINK = "https://t.me/hari_invest2";

const tabs = [
  {
    id: "dashboard",
    label: "📊 Tableau de bord",
    image: new URL("../assets/journal/1.png", import.meta.url).href,
  },
  {
    id: "analytics",
    label: "📈 Analytics",
    image: new URL("../assets/journal/2.png", import.meta.url).href,
  },
  {
    id: "mentor",
    label: "🤖 Mentor × IA",
    image: new URL("../assets/journal/3.png", import.meta.url).href,
  },
  {
    id: "calendrier",
    label: "📅 Calendrier",
    image: new URL("../assets/journal/4.png", import.meta.url).href,
  },
];

/* ══════════════════════════  JOURNAL SECTION  ══════════════════════════════ */
const JournalSection = () => {
  const [active, setActive]       = useState(0);
  const [name, setName]           = useState("");
  const [email, setEmail]         = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [imgError, setImgError]   = useState<Record<number, boolean>>({});

  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    // ← Branche ici ton webhook / API pour sauvegarder le lead
    setSubmitted(true);
  };

  const currentTab = tabs[active];

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="max-w-3xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Ton journal de trading.{" "}
            <span className="gradient-text">Professionnel. Gratuit.</span>
          </h2>
          <p className="text-muted-foreground italic">
            L'amateur regarde son solde. Le pro mesure ses patterns.
          </p>
        </motion.div>

        {/* ── Tabs ── */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => { setActive(i); setImgError((p) => ({ ...p, [i]: false })); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === i
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Image ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong rounded-2xl overflow-hidden glow-border"
          >
            {!imgError[active] ? (
              <img
                src={currentTab.image}
                alt={currentTab.label}
                className="w-full h-auto block"
                style={{ display: "block", maxWidth: "100%" }}
                onError={() => setImgError((p) => ({ ...p, [active]: true }))}
              />
            ) : (
              /* Fallback si image absente */
              <div className="aspect-video flex flex-col items-center justify-center p-8 bg-gradient-to-b from-primary/5 to-transparent">
                <div className="text-5xl mb-4">{currentTab.label.split(" ")[0]}</div>
                <p className="text-sm text-muted-foreground text-center">
                  Image non trouvée — vérifie{" "}
                  <code className="text-xs bg-white/10 px-1 rounded">src/assets/journal/{active + 1}.png</code>
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── CTA Formulaire ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <div
            className="rounded-2xl px-6 py-6 text-center"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <p className="text-sm font-semibold text-foreground mb-1">Accéder à la démo du journal</p>
            <p className="text-xs text-muted-foreground mb-5">
              Laisse ton prénom et ton email — on t'envoie l'accès dès que c'est disponible.
            </p>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4"
                >
                  <input
                    type="text"
                    placeholder="Ton prénom"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="flex-1 bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
                  />
                  <input
                    type="email"
                    placeholder="Ton email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
                  />
                  <button
                    type="submit"
                    className="btn-glow py-3 px-5 text-sm font-bold whitespace-nowrap flex-shrink-0"
                  >
                    Voir la démo →
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-lg mx-auto mb-4 rounded-xl px-5 py-4"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <p className="text-base font-bold text-white mb-1">🚀 Bientôt disponible !</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    On a bien reçu ton prénom et ton email.<br />
                    Tu recevras un lien d'accès dès que la démo sera en ligne — merci pour ta patience !
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mention membres Academy */}
            <div
              className="flex items-center justify-center gap-2 pt-3 mt-1"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <span className="text-amber-400 text-xs">⭐</span>
              <p className="text-xs text-muted-foreground">
                Membre MITrad Academy ?{" "}
                <a
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline"
                >
                  Accès gratuit inclus dans ton offre →
                </a>
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default JournalSection;