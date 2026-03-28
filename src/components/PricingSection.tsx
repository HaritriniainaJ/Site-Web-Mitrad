import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

/* ══════════════════════════  LINKS  ════════════════════════════════════════ */
const LINKS = {
  entry:        "https://whop.com/joined/mitrad-academie/products/furum-mitrad/",
  orderflow:    "https://whop.com/joined/mitrad-academie/products/bookmap-footprint/",
  skool:        "https://whop.com/joined/mitrad-academie/products/mitrad-skool/",
  academy12:    "https://whop.com/joined/mitrad-academie/products/mitrad-academie-8a/",
  academy6:     "https://whop.com/joined/mitrad-academie/products/mitrad-academie-cf/",
  academyDom12: "https://whop.com/joined/mitrad-academie/products/scalping-dom-membre-copy/",
  academyDom6:  "https://whop.com/joined/mitrad-academie/products/mitrad-academie-dom-copy/",
};

/* ══════════════════════════  HOOK TAUX USD→MGA  ═══════════════════════════ */
const useUSDtoMGA = () => {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRate = async () => {
    try {
      const res = await fetch(
        "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json"
      );
      const data = await res.json();
      const mga = data?.usd?.mga;
      if (mga) setRate(mga);
    } catch { /* silencieux */ }
    finally { setLoading(false); }
  };

  useEffect(() => {
    fetchRate();
    const interval = setInterval(fetchRate, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { rate, loading };
};

const formatMGA = (usd: number, rate: number) =>
  new Intl.NumberFormat("fr-MG").format(Math.round(usd * rate));

/* ══════════════════════════  TYPES  ════════════════════════════════════════ */
type PlanColor = "gray" | "blue" | "gold" | "teal";

type Plan = {
  id: string;
  name: string;
  badge: string;
  price: (annual: boolean) => string;
  priceUSD: (annual: boolean) => number;
  period: (annual: boolean) => string;
  savings: (annual: boolean) => string | null;
  link: (annual: boolean) => string;
  tagline: string;
  problem: string;
  features: string[];
  excluded: string[];
  cta: string;
  featured: boolean;
  color: PlanColor;
};

/* ══════════════════════════  MODAL  ════════════════════════════════════════ */
const PlanModal = ({
  plan, annual, rate, loading, onClose,
}: {
  plan: Plan; annual: boolean; rate: number | null; loading: boolean; onClose: () => void;
}) => {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const isGold = plan.color === "gold";
  const isBlue = plan.color === "blue";
  const isTeal = plan.color === "teal";

  const ac = isGold ? "rgb(245,158,11)" : isBlue ? "rgb(59,130,246)" : isTeal ? "rgb(20,184,166)" : "rgb(148,163,184)";
  const al = isGold ? "rgba(245,158,11,0.12)" : isBlue ? "rgba(59,130,246,0.12)" : isTeal ? "rgba(20,184,166,0.12)" : "rgba(148,163,184,0.08)";
  const ab = isGold ? "rgba(245,158,11,0.25)" : isBlue ? "rgba(59,130,246,0.25)" : isTeal ? "rgba(20,184,166,0.25)" : "rgba(148,163,184,0.15)";

  const price    = plan.price(annual);
  const priceUSD = plan.priceUSD(annual);
  const period   = plan.period(annual);
  const savings  = plan.savings(annual);
  const link     = plan.link(annual);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 32 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(145deg, rgba(15,15,20,0.98) 0%, rgba(8,8,12,0.99) 100%)",
            border: `1px solid ${ab}`,
            boxShadow: `0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px ${ab}, inset 0 1px 0 rgba(255,255,255,0.04)`,
            maxHeight: "90vh", overflowY: "auto",
          }}
        >
          <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${ac}, transparent)` }} />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-40 rounded-full pointer-events-none" style={{ background: al, filter: "blur(40px)" }} />

          {/* Header */}
          <div className="relative px-8 pt-8 pb-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                {plan.featured && (
                  <div className="mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/25 uppercase tracking-wider">
                      ⭐ Recommandé
                    </span>
                  </div>
                )}
                <h2 className="font-display text-2xl font-bold mb-1" style={{ color: ac }}>{plan.name}</h2>
                <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: ac, opacity: 0.6 }}>{plan.badge}</p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 mt-1"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.10)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              >
                <X className="w-4 h-4 text-white/50" />
              </button>
            </div>

            <div className="rounded-2xl p-5 flex items-center justify-between" style={{ background: al, border: `1px solid ${ab}` }}>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-white">{price}</span>
                  <span className="text-white/40 text-sm">{period}</span>
                </div>
                {rate && priceUSD > 0 && (
                  <p className="text-[11px] font-mono mt-1" style={{ color: ac, opacity: 0.7 }}>≈ {formatMGA(priceUSD, rate)} Ar</p>
                )}
                {loading && <p className="text-[11px] font-mono mt-1 text-white/20 animate-pulse">≈ chargement...</p>}
              </div>
              {savings && (
                <div className="px-3 py-1.5 rounded-xl text-xs font-bold" style={{ background: al, color: ac, border: `1px solid ${ab}` }}>{savings}</div>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/50 italic">"{plan.problem}"</p>
          </div>

          <div className="mx-8 h-px" style={{ background: `linear-gradient(90deg, transparent, ${ab}, transparent)` }} />

          <div className="px-8 py-6">
            <div className="grid grid-cols-2 gap-3">
              {plan.features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.3 }}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: al, border: `1px solid ${ab}` }}>
                    <Check className="w-3 h-3" style={{ color: ac }} />
                  </div>
                  <span className="text-sm text-white/65 leading-relaxed">{f}</span>
                </motion.div>
              ))}
              {plan.excluded.map((f) => (
                <div key={f} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.1)" }}>
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-red-500/10 border border-red-500/20">
                    <X className="w-3 h-3 text-red-400" />
                  </div>
                  <span className="text-sm text-red-400/60 leading-relaxed">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="px-8 pb-8">
            <motion.a
              href={link} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="block w-full text-center py-4 rounded-2xl font-bold text-sm transition-all duration-300"
              style={
                isGold ? { background: "linear-gradient(135deg, rgb(245,158,11), rgb(234,179,8))", color: "black", boxShadow: "0 8px 32px rgba(245,158,11,0.35), inset 0 1px 0 rgba(255,255,255,0.2)" }
                : isTeal ? { background: "linear-gradient(135deg, rgb(20,184,166), rgb(6,182,212))", color: "black", boxShadow: "0 8px 32px rgba(20,184,166,0.3)" }
                : { background: al, color: ac, border: `1px solid ${ab}`, boxShadow: `0 8px 32px ${al}` }
              }
            >
              {plan.cta} →
            </motion.a>
            <p className="text-center text-[10px] text-white/20 font-mono mt-3 tracking-wide">
              Paiement sécurisé · Mobile Money · Crypto · Carte Visa
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ══════════════════════════  PLAN CARD  ════════════════════════════════════ */
const PlanCard = ({
  plan, annual, rate, loading, onDetail, delay, inView,
}: {
  plan: Plan; annual: boolean; rate: number | null; loading: boolean;
  onDetail: () => void; delay: number; inView: boolean;
}) => {
  const isGold = plan.color === "gold";
  const isTeal = plan.color === "teal";
  const isBlue = plan.color === "blue";
  const isGray = plan.color === "gray";

  const ac = isGold ? "rgb(245,158,11)" : isBlue ? "rgb(59,130,246)" : isTeal ? "rgb(20,184,166)" : "rgb(148,163,184)";
  const al = isGold ? "rgba(245,158,11,0.12)" : isBlue ? "rgba(59,130,246,0.12)" : isTeal ? "rgba(20,184,166,0.12)" : "rgba(148,163,184,0.08)";
  const ab = isGold ? "rgba(245,158,11,0.25)" : isBlue ? "rgba(59,130,246,0.25)" : isTeal ? "rgba(20,184,166,0.25)" : "rgba(148,163,184,0.15)";

  const cardBorder = isGold ? "rgba(245,158,11,0.28)" : isBlue ? "rgba(59,130,246,0.2)" : isTeal ? "rgba(20,184,166,0.28)" : "rgba(255,255,255,0.08)";
  const cardBg     = isGold ? "linear-gradient(160deg, rgba(245,158,11,0.06) 0%, rgba(0,0,0,0) 55%)"
                   : isBlue ? "linear-gradient(160deg, rgba(59,130,246,0.05) 0%, rgba(0,0,0,0) 55%)"
                   : isTeal ? "linear-gradient(160deg, rgba(20,184,166,0.06) 0%, rgba(0,0,0,0) 55%)"
                   : "rgba(255,255,255,0.02)";

  const price   = plan.price(annual);
  const priceUS = plan.priceUSD(annual);
  const period  = plan.period(annual);
  const savings = plan.savings(annual);
  const link    = plan.link(annual);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-2xl p-6 flex flex-col h-full"
      style={{ border: `1px solid ${cardBorder}`, background: cardBg, backdropFilter: "blur(16px)" }}
    >
      {/* top glow line */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl" style={{ background: `linear-gradient(90deg, transparent, ${ac}55, transparent)` }} />

      {plan.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap z-10 shadow-lg">
          ⭐ RECOMMANDÉ
        </div>
      )}

      <h3 className="font-display text-lg font-bold mb-0.5" style={{ color: ac }}>{plan.name}</h3>
      <span className="text-[10px] font-semibold tracking-wider mb-4" style={{ color: ac, opacity: 0.55 }}>{plan.badge}</span>

      {/* Prix */}
      <div className="mb-0.5">
        <span className="font-display text-3xl font-bold text-white">{price}</span>
        <span className="text-white/35 text-sm ml-1">{period}</span>
      </div>
      <div className="h-5 mb-1 flex items-center">
        {rate && priceUS > 0 && <span className="text-[11px] font-mono" style={{ color: ac, opacity: 0.4 }}>≈ {formatMGA(priceUS, rate)} Ar</span>}
        {loading && priceUS > 0 && <span className="text-[10px] text-white/20 font-mono animate-pulse">≈ chargement...</span>}
      </div>

      {/* Savings */}
      <div className="h-7 mb-3 flex items-center">
        {savings && (
          <motion.span
            key={savings}
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="inline-block text-xs px-3 py-1 rounded-full font-bold"
            style={{ background: al, color: ac, border: `1px solid ${ab}` }}
          >
            {savings}
          </motion.span>
        )}
      </div>

      <p className="text-sm font-medium mb-6 flex-1 leading-relaxed" style={{ color: ac, opacity: 0.8 }}>{plan.tagline}</p>

      {/* CTA */}
      <a
        href={link} target="_blank" rel="noopener noreferrer"
        className="block text-center text-sm font-bold py-3 rounded-xl w-full transition-all duration-200 mb-3"
        style={
          isGold ? { background: "linear-gradient(135deg, rgb(245,158,11), rgb(234,179,8))", color: "black", boxShadow: "0 4px 20px rgba(245,158,11,0.3)" }
          : isTeal ? { background: "linear-gradient(135deg, rgb(20,184,166), rgb(6,182,212))", color: "black", boxShadow: "0 4px 20px rgba(20,184,166,0.25)" }
          : isGray ? { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.1)" }
          : { background: "transparent", color: ac, border: `1px solid ${ab}` }
        }
        onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
      >
        {plan.cta}
      </a>

      {/* Voir les détails */}
      <button
        onClick={onDetail}
        className="w-full text-center text-xs py-2 rounded-xl border transition-all duration-200 font-medium"
        style={{ color: "rgba(255,255,255,0.3)", borderColor: "rgba(255,255,255,0.1)", background: "transparent" }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
      >
        Voir les détails →
      </button>
    </motion.div>
  );
};

/* ══════════════════════════  TOGGLE  ═══════════════════════════════════════ */
const PeriodToggle = ({ annual, setAnnual }: { annual: boolean; setAnnual: (v: boolean) => void }) => (
  <div
    className="inline-flex items-center rounded-full p-1 gap-1"
    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
  >
    {([{ label: "6 mois", val: false }, { label: "1 an", val: true }] as const).map(({ label, val }) => (
      <button
        key={label}
        onClick={() => setAnnual(val)}
        className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
        style={
          annual === val
            ? { background: "rgba(255,255,255,0.12)", color: "white", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }
            : { color: "rgba(255,255,255,0.35)" }
        }
      >
        {label}
      </button>
    ))}
  </div>
);

/* ══════════════════════════  PRICING SECTION  ══════════════════════════════ */
const PricingSection = () => {
  const [annual, setAnnual] = useState(true);
  const [activePlan, setActivePlan] = useState<Plan | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { rate, loading } = useUSDtoMGA();

  /* Entry plan — pour la modal uniquement */
  const entryPlan: Plan = {
    id: "entry", name: "Entry", badge: "COMMUNAUTÉ",
    price: () => "$0", priceUSD: () => 0, period: () => "Gratuit", savings: () => null,
    link: () => LINKS.entry,
    tagline: "Commence à apprendre, gratuitement.",
    problem: "Tu débutes et veux apprendre sans risque financier",
    features: ["Accès communauté traders", "Ressources de base", "Bases gratuites"],
    excluded: [],
    cta: "Rejoindre gratuitement",
    featured: false, color: "gray",
  };

  const plans: Plan[] = [
    /* Skool */
    {
      id: "skool", name: "Skool", badge: "CONTENU + COMMUNAUTÉ",
      price: () => "$90", priceUSD: () => 90, period: () => "/ an", savings: () => null,
      link: () => LINKS.skool,
      tagline: "Un programme complet, à ton rythme.",
      problem: "Tu veux un vrai programme sans engagement de coaching",
      features: ["Accès à tous les contenus", "Programme structuré complet", "Mindset, ICT, Analyse Fonda", "Des exercices pour chaque partie"],
      excluded: ["Pas de suivi 1v1", "Pas d'outils Orderflow"],
      cta: "Commencer maintenant",
      featured: false, color: "blue",
    },
    /* Orderflow Tools */
    {
      id: "orderflow", name: "Orderflow Tools", badge: "BOOKMAP & FOOTPRINT",
      price: () => "$60", priceUSD: () => 60, period: () => "/ an", savings: () => null,
      link: () => LINKS.orderflow,
      tagline: "Booste ta stratégie avec les outils pros.",
      problem: "Tu as déjà ta stratégie, tu veux booster tes performances avec l'orderflow",
      features: ["Accès complet Bookmap", "Accès complet Footprint", "Guide d'installation pas à pas", "Contenu structuré & exemples de setup", "Setup de confirmation clé en main", "Templates prêts à utiliser", "Trade recap — comprendre les vrais setups", "Support via chat (questions illimitées)"],
      excluded: ["Pas de suivi 1v1 en live"],
      cta: "Accéder aux outils",
      featured: false, color: "teal",
    },
    /* Academy */
    {
      id: "academy", name: "Academy", badge: "ICT AVANCÉ + ORDERFLOW",
      price: (a) => a ? "$250" : "$150",
      priceUSD: (a) => a ? 250 : 150,
      period: (a) => a ? "/ an" : "/ 6 mois",
      savings: (a) => a ? "Économisez $50" : null,
      link: (a) => a ? LINKS.academy12 : LINKS.academy6,
      tagline: "Un coach dédié qui connaît ton profil.",
      problem: "Tu veux un accompagnement réel avec un humain qui connaît ton profil",
      features: ["Suivi 1v1 avec coach dédié", "ICT avancé", "Bookmap & Footprint pour confirmation", "Journal PRO offert", "Outils Backtesting offerts", "Outils Orderflow + guide", "Live Trading quotidien", "Recap trades vidéo"],
      excluded: [],
      cta: "Rejoindre l'Academy",
      featured: true, color: "gold",
    },
    /* Academy DOM */
    {
      id: "academydom", name: "Academy DOM", badge: "100% CARNET D'ORDRE",
      price: (a) => a ? "$250" : "$150",
      priceUSD: (a) => a ? 250 : 150,
      period: (a) => a ? "/ an" : "/ 6 mois",
      savings: (a) => a ? "Économisez $50" : null,
      link: (a) => a ? LINKS.academyDom12 : LINKS.academyDom6,
      tagline: "Scalping rapide, basée sur le DOM.",
      problem: "Une méthode scalping rapide, basée sur le DOM. Quelques minutes suffisent",
      features: ["Suivi 1v1 avec coach dédié", "Focus exclusif carnet d'ordres", "Scalping 100% DOM", "Outils Offert", "Winrate élevé", "Sessions max 30 min à 2h"],
      excluded: [],
      cta: "Rejoindre Academy-DOM",
      featured: false, color: "gold",
    },
  ];

  return (
    <section id="offres" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Une offre pour chaque <span className="gradient-text">objectif.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Chaque programme répond à un besoin réel. Pas de fioriture — que de la valeur.
          </p>
        </motion.div>

        {/* ── Entry Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="relative rounded-2xl px-6 py-4 mb-4 flex items-center justify-between gap-6 overflow-hidden"
          style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div className="flex items-center gap-5 min-w-0">
            <div className="flex-shrink-0">
              <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full block mb-1.5"
                style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}>
                Gratuit
              </span>
              <h3 className="font-display text-base font-bold text-white/65">Entry</h3>
              <p className="text-[10px] text-white/30 tracking-wider font-semibold">COMMUNAUTÉ</p>
            </div>
            <div className="w-px h-10 bg-white/8 flex-shrink-0" />
            <p className="text-sm text-white/40 hidden sm:block">
              Accès à la communauté, ressources de base et fondamentaux — sans engagement.
            </p>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="text-right">
              <span className="font-display text-2xl font-bold text-white/55">$0</span>
              <span className="text-white/25 text-xs ml-1">Gratuit</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <a
                href={LINKS.entry} target="_blank" rel="noopener noreferrer"
                className="text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-200 whitespace-nowrap"
                style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.1)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; }}
              >
                Rejoindre gratuitement →
              </a>
              <button
                onClick={() => setActivePlan(entryPlan)}
                className="text-xs py-1 rounded-xl text-center transition-all duration-200"
                style={{ color: "rgba(255,255,255,0.25)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.45)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.25)"; }}
              >
                Voir les détails →
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── Toggle centré ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
          className="flex justify-center mb-6"
        >
          <PeriodToggle annual={annual} setAnnual={setAnnual} />
        </motion.div>

        {/* ── Grille 4 colonnes ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan, i) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              annual={annual}
              rate={rate}
              loading={loading}
              onDetail={() => setActivePlan(plan)}
              delay={0.2 + i * 0.08}
              inView={inView}
            />
          ))}
        </div>

        {/* Taux */}
        {rate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="text-center mt-5">
            <span className="text-[11px] text-white/15 font-mono">
              1 USD = {new Intl.NumberFormat("fr-MG").format(Math.round(rate))} Ar · taux en temps réel
            </span>
          </motion.div>
        )}

        {/* Note support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-8 mx-auto max-w-2xl glass rounded-2xl px-6 py-4 border border-primary/20 flex items-start gap-4"
        >
          <span className="text-2xl mt-0.5">🤝</span>
          <div>
            <p className="text-sm font-semibold text-foreground mb-1">
              Après ton paiement, tu es automatiquement redirigé vers notre support
            </p>
            <p className="text-xs text-muted-foreground">
              Un membre de l'équipe te guide pas à pas pour configurer ton accès, rejoindre le groupe et démarrer immédiatement.
            </p>
          </div>
        </motion.div>

        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground">
            Paiement sécurisé — Mobile Money · Crypto · Carte Visa
          </p>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activePlan && (
          <PlanModal
            plan={activePlan} annual={annual}
            rate={rate} loading={loading}
            onClose={() => setActivePlan(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default PricingSection;