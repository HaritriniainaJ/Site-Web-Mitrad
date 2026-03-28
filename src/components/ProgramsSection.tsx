import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

import prog1 from "@/assets/prog1.png";
import prog2 from "@/assets/prog2.png";
import prog3 from "@/assets/prog3.png";
import prog4 from "@/assets/prog4.png";
import prog5 from "@/assets/prog5.png";

const tabs = [
  {
    num: "01",
    label: "Mindset",
    title: "Mindset du Trader Professionnel",
    desc: "Psychologie du trading, gestion émotionnelle, discipline, routine. La base de tout trader rentable.",
    modules: ["Psychologie du trading", "Gestion des émotions", "Routine quotidienne", "Journal mental"],
    image: prog1,
  },
  {
    num: "02",
    label: "ICT Avancé",
    title: "Smart Money Concepts — ICT",
    desc: "Structure de marché, Order Blocks, Fair Value Gaps, liquidités, biais directionnel. La méthode institutionnelle.",
    modules: ["Structure de marché", "Order Blocks & FVG", "Liquidités & Imbalances", "Biais directionnel"],
    image: prog2,
  },
  {
    num: "03",
    label: "Analyse Fondamentale",
    title: "Analyse Fondamentale & News",
    desc: "Calendrier économique, réaction aux news, corrélations, impact sur le price action.",
    modules: ["Calendrier économique", "Trading de news", "Corrélations marchés", "Macro-économie"],
    image: prog3,
  },
  {
    num: "04",
    label: "Orderflow",
    title: "Outils de Confirmation Orderflow",
    desc: "Footprint charts, Bookmap, lecture du DOM, absorption, imbalances. Confirmation ultime pour tes entrées.",
    modules: ["Footprint Charts", "Bookmap & Heatmap", "DOM / Carnet d'ordres", "Absorption & Imbalances"],
    image: prog4,
  },
  {
    num: "05",
    label: "Trading IA",
    title: "Intelligence Artificielle & Trading",
    desc: "Utilise l'IA pour analyser tes trades, détecter des patterns et optimiser ta stratégie.",
    modules: ["Analyse IA de trades", "Détection de patterns", "Optimisation stratégie", "Outils IA fournis"],
    image: prog5,
  },
];

const stats = [
  { value: "+70%", label: "traders financés" },
  { value: "30 min", label: "par session suffisent" },
  { value: "3 mois", label: "premiers résultats" },
];

const ProgramsSection = () => {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const current = tabs[active];

  return (
    <section id="programmes" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background ambiance */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[300px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Une formation complète.{" "}
            <span className="gradient-text">Pas un simple cours.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            5 piliers maîtrisés = un trader financé.
          </p>
        </motion.div>

        {/* ── Layout : nav verticale gauche + image + contenu droite ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid lg:grid-cols-[220px_1fr] gap-5 items-stretch"
        >

          {/* ── Nav verticale gauche ── */}
          <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {tabs.map((tab, i) => (
              <button
                key={tab.num}
                onClick={() => setActive(i)}
                className={`group relative flex-shrink-0 text-left rounded-xl px-4 py-3 flex items-center gap-3 transition-all duration-300 border
                  ${active === i
                    ? "border-primary/40 bg-primary/8 shadow-lg shadow-primary/10"
                    : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                  }`}
              >
                {/* Indicateur actif */}
                {active === i && (
                  <motion.div
                    layoutId="progIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`font-mono text-[10px] font-bold flex-shrink-0 transition-colors duration-300 ${
                  active === i ? "text-primary" : "text-white/20 group-hover:text-primary/50"
                }`}>
                  {tab.num}
                </span>
                <span className={`font-display text-sm font-semibold transition-colors duration-300 whitespace-nowrap ${
                  active === i ? "text-white" : "text-white/50 group-hover:text-white/70"
                }`}>
                  {tab.label}
                </span>
              </button>
            ))}

            {/* Compteur modules */}
            <div className="hidden lg:flex items-center gap-2 px-4 mt-auto pt-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <span className="text-[11px] text-white/30 font-mono">
                {current.modules.length} modules
              </span>
            </div>
          </div>

          {/* ── Contenu principal ── */}
          <div className="grid md:grid-cols-[1fr_1.1fr] gap-4 items-stretch">

            {/* Colonne gauche : texte + modules */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${active}`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5 justify-center"
              >
                <div>
                  <p className="text-[11px] text-primary font-mono font-bold tracking-widest uppercase mb-3">
                    Module {current.num} / 05
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-3 leading-snug">
                    {current.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{current.desc}</p>
                </div>

                {/* Modules animés en cascade */}
                <div className="flex flex-col gap-2">
                  {current.modules.map((mod, i) => (
                    <motion.div
                      key={mod}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.3 }}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 border border-white/[0.06] bg-white/[0.03] hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group cursor-default"
                    >
                      {/* Check animé */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.08 + 0.15, type: "spring", stiffness: 400 }}
                        className="w-5 h-5 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors"
                      >
                        <svg className="w-2.5 h-2.5 text-primary" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </motion.div>
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{mod}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Colonne droite : image */}
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`img-${active}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {/* Numéro glow */}
                  <span
                    className="absolute bottom-4 right-5 font-mono text-[56px] font-black leading-none select-none text-blue-400/70"
                    style={{ textShadow: "0 0 20px rgba(59,130,246,0.8), 0 0 50px rgba(59,130,246,0.3)" }}
                  >
                    {current.num}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* ── CTA Pillules rouge/bleu ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-14 relative rounded-2xl overflow-hidden border border-white/[0.08] bg-black/40 backdrop-blur-sm"
        >
          {/* Glow background split */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-red-950/40 to-transparent" />
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-950/40 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-red-500/30 via-white/10 to-blue-500/30" />
          </div>

          <div className="relative p-8 flex flex-col lg:flex-row items-center gap-8">

            {/* Illustration pillules */}
            <div className="flex-shrink-0 flex items-center gap-3">
              {/* Pillule rouge */}
              <motion.div
                animate={{ rotate: [-8, -6, -8], y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-14 h-28 rounded-full flex flex-col overflow-hidden shadow-2xl"
                style={{ boxShadow: "0 0 30px rgba(239,68,68,0.5), 0 0 60px rgba(239,68,68,0.2)" }}
              >
                <div className="flex-1 bg-gradient-to-b from-red-400 to-red-600" />
                <div className="h-px bg-white/20" />
                <div className="flex-1 bg-gradient-to-b from-red-600 to-red-800" />
                {/* Reflet */}
                <div className="absolute top-2 left-2 w-3 h-8 rounded-full bg-white/20 blur-sm" />
              </motion.div>

              {/* VS */}
              <span className="font-mono text-xs text-white/20 font-bold">VS</span>

              {/* Pillule bleue */}
              <motion.div
                animate={{ rotate: [8, 6, 8], y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="relative w-14 h-28 rounded-full flex flex-col overflow-hidden shadow-2xl"
                style={{ boxShadow: "0 0 30px rgba(59,130,246,0.5), 0 0 60px rgba(59,130,246,0.2)" }}
              >
                <div className="flex-1 bg-gradient-to-b from-blue-400 to-blue-600" />
                <div className="h-px bg-white/20" />
                <div className="flex-1 bg-gradient-to-b from-blue-600 to-blue-900" />
                {/* Reflet */}
                <div className="absolute top-2 left-2 w-3 h-8 rounded-full bg-white/20 blur-sm" />
              </motion.div>
            </div>

            {/* Texte central */}
            <div className="flex-1 text-center lg:text-left">
              <p className="text-[11px] text-white/40 font-mono tracking-widest uppercase mb-2">Le choix est simple</p>
              <h4 className="font-display text-xl md:text-2xl font-bold text-white mb-3 leading-snug">
                Continuer à perdre — ou rejoindre ceux qui{" "}
                <span className="gradient-text">performent déjà.</span>
              </h4>
              <p className="text-sm text-slate-400 leading-relaxed max-w-lg">
                MITrad Academy te donne une méthode éprouvée, un coach dédié, des outils professionnels et une communauté active. Avec tout ça réuni, ne pas progresser devient presque impossible.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mt-5 justify-center lg:justify-start">
                {stats.map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <div className="font-display text-2xl font-black text-primary">{s.value}</div>
                    <div className="text-[11px] text-white/40 font-mono">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex-shrink-0">
              <a
                href="#offres"
                className="btn-glow block text-center whitespace-nowrap"
              >
                Prendre la pillule bleue →
              </a>
              <p className="text-[10px] text-white/25 text-center mt-2 font-mono">
                Accès immédiat · Sans engagement
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ProgramsSection;