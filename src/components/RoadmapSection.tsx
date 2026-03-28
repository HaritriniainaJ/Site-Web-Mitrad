import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import roadmapBg from "@/assets/roadmap-bg.png";

const steps = [
  {
    num: "01",
    title: "Diagnostic & Mindset",
    desc: "Identification de tes blocages, analyse de ton profil trader, état d'esprit du professionnel.",
    tag: "Semaine 1-2",
    icon: "🧠",
  },
  {
    num: "02",
    title: "Analyse Technique ICT",
    desc: "Smart Money Concepts, structure de marché, biais directionnel, liquidités.",
    tag: "Semaine 3-4",
    icon: "📊",
  },
  {
    num: "03",
    title: "Orderflow & Confirmation",
    desc: "Footprint charts, Bookmap, lecture du DOM, absorption, imbalances.",
    tag: "Semaine 5-6",
    icon: "🔬",
  },
  {
    num: "04",
    title: "Backtesting & Journal PRO",
    desc: "Validation de ta stratégie sur données historiques. Journal PRO en main dès le départ.",
    tag: "Semaine 7-8",
    icon: "📋",
  },
  {
    num: "05",
    title: "Live Trading avec Coach",
    desc: "Trading en conditions réelles, feedback immédiat, recap vidéo quotidien.",
    tag: "Semaine 9-10",
    icon: "🎯",
  },
  {
    num: "06",
    title: "Prop Firm Ready",
    desc: "Passage des challenges, gestion du drawdown, premier payout.",
    tag: "Semaine 11-12",
    icon: "🏆",
    badge: "Objectif : Premier Payout",
    highlight: true,
  },
];

const RoadmapSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="roadmap" className="section-padding relative overflow-hidden" ref={ref}>

      {/* ── Image de fond astronaute ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={roadmapBg}
          alt=""
          className="w-full h-full object-cover object-center"
          aria-hidden="true"
          initial={{ scale: 1.08 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 8, ease: "easeOut" }}
        />
        {/* Overlay sombre pour lisibilité */}
        <div className="absolute inset-0 bg-black/70" />
        {/* Fondu haut et bas */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            De zéro à rentable en{" "}
            <span className="gradient-text">90 jours.</span>
          </h2>
          <p className="text-muted-foreground text-lg">Notre roadmap éprouvée.</p>
        </motion.div>

        {/* ── DESKTOP ── */}
        <div className="hidden md:flex flex-col gap-0">

          {/* Rangée HAUTE : cartes 01, 03, 05 */}
          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => (
              <div key={`top-${step.num}`} className="flex flex-col items-center">
                {i % 2 === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: -24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.12 }}
                    className={`w-full rounded-2xl p-4 border flex flex-col gap-2 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg cursor-default ${
                      step.highlight
                        ? "border-primary/50 bg-primary/10 backdrop-blur-sm hover:border-primary/80 hover:bg-primary/20 hover:shadow-primary/20"
                        : "border-white/[0.12] bg-black/60 backdrop-blur-sm hover:border-primary/40 hover:bg-black/80 hover:shadow-primary/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-blue-300 font-bold tracking-widest uppercase">{step.tag}</span>
                      <span className="text-base">{step.icon}</span>
                    </div>
                    <h3 className="font-display text-sm font-bold leading-snug text-white">{step.title}</h3>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{step.desc}</p>
                    {step.badge && (
                      <span className="self-start text-[10px] bg-primary/15 text-blue-300 px-2 py-0.5 rounded-full font-semibold border border-primary/20">
                        🏆 {step.badge}
                      </span>
                    )}
                  </motion.div>
                ) : (
                  <div className="flex-1" />
                )}
              </div>
            ))}
          </div>

          {/* Connecteurs HAUT vers ligne */}
          <div className="grid grid-cols-6 gap-4 h-8">
            {steps.map((step, i) => (
              <div key={`conn-top-${step.num}`} className="flex justify-center">
                {i % 2 === 0 ? (
                  <motion.div
                    className="w-px h-full bg-primary/30"
                    initial={{ scaleY: 0, originY: 1 }}
                    animate={inView ? { scaleY: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
                  />
                ) : null}
              </div>
            ))}
          </div>

          {/* ── LIGNE CENTRALE avec cercles ── */}
          <div className="relative grid grid-cols-6 gap-4 items-center">

            {/* Ligne de base */}
            <div
              className="absolute top-1/2 -translate-y-1/2 h-px z-0"
              style={{
                left: "calc(100% / 12)",
                right: "calc(100% / 12)",
                background: "rgba(59,130,246,0.12)",
              }}
            />

            {/* Ligne lumineuse progressive */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 h-[2px] z-0"
              style={{
                left: "calc(100% / 12)",
                right: "calc(100% / 12)",
                transformOrigin: "left center",
              }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div
                className="w-full h-full"
                style={{
                  background: "linear-gradient(to right, #1d4ed8, #3b82f6, #60a5fa, #93c5fd)",
                  boxShadow: "0 0 6px 1px rgba(96,165,250,0.8), 0 0 16px 3px rgba(59,130,246,0.4)",
                }}
              />
            </motion.div>

            {/* Cercles numérotés */}
            {steps.map((step, i) => (
              <motion.div
                key={`circle-${step.num}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.28, type: "spring", stiffness: 300, damping: 22 }}
                className="relative z-10 flex justify-center"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 shadow-lg ${
                    step.highlight
                      ? "bg-primary border-primary shadow-primary/50"
                      : "bg-black/60 border-primary/60 backdrop-blur-sm"
                  }`}
                >
                  <span className={`font-display text-sm font-bold ${step.highlight ? "text-white" : "text-primary"}`}>
                    {step.num}
                  </span>
                  {step.highlight && (
                    <span className="absolute inset-0 rounded-full animate-ping bg-primary/20" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Connecteurs BAS vers cartes */}
          <div className="grid grid-cols-6 gap-4 h-8">
            {steps.map((step, i) => (
              <div key={`conn-bot-${step.num}`} className="flex justify-center">
                {i % 2 !== 0 ? (
                  <motion.div
                    className="w-px h-full bg-primary/30"
                    initial={{ scaleY: 0, originY: 0 }}
                    animate={inView ? { scaleY: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
                  />
                ) : null}
              </div>
            ))}
          </div>

          {/* Rangée BASSE : cartes 02, 04, 06 */}
          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => (
              <div key={`bot-${step.num}`} className="flex flex-col items-center">
                {i % 2 !== 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.12 }}
                    className={`w-full rounded-2xl p-4 border flex flex-col gap-2 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg cursor-default ${
                      step.highlight
                        ? "border-primary/50 bg-primary/10 backdrop-blur-sm hover:border-primary/80 hover:bg-primary/20 hover:shadow-primary/20"
                        : "border-white/[0.12] bg-black/60 backdrop-blur-sm hover:border-primary/40 hover:bg-black/80 hover:shadow-primary/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-blue-300 font-bold tracking-widest uppercase">{step.tag}</span>
                      <span className="text-base">{step.icon}</span>
                    </div>
                    <h3 className="font-display text-sm font-bold leading-snug text-white">{step.title}</h3>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{step.desc}</p>
                    {step.badge && (
                      <span className="self-start text-[10px] bg-primary/15 text-blue-300 px-2 py-0.5 rounded-full font-semibold border border-primary/20">
                        🏆 {step.badge}
                      </span>
                    )}
                  </motion.div>
                ) : (
                  <div className="flex-1" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── MOBILE : liste verticale ── */}
        <div className="md:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-primary/10" />
          <motion.div
            className="absolute left-6 top-0 w-px origin-top"
            style={{
              background: "linear-gradient(to bottom, #3b82f6, #60a5fa, #93c5fd)",
              boxShadow: "0 0 6px 1px rgba(96,165,250,0.7)",
            }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.8, delay: 0.3, ease: "easeInOut" }}
          >
            <div className="w-full h-full" />
          </motion.div>

          <div className="flex flex-col gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className={`relative z-10 w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center border-2 ${
                  step.highlight ? "bg-primary border-primary shadow-lg shadow-primary/40" : "bg-black/60 border-primary/50 backdrop-blur-sm"
                }`}>
                  <span className={`font-display text-sm font-bold ${step.highlight ? "text-white" : "text-primary"}`}>
                    {step.num}
                  </span>
                </div>
                <div className={`flex-1 rounded-2xl p-4 border transition-all duration-300 hover:scale-[1.02] cursor-default ${
                  step.highlight ? "border-primary/40 bg-primary/10 backdrop-blur-sm hover:border-primary/70 hover:bg-primary/20" : "border-white/[0.12] bg-black/60 backdrop-blur-sm hover:border-primary/40 hover:bg-black/80"
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-blue-300 font-bold tracking-widest uppercase">{step.tag}</span>
                    <span className="text-base">{step.icon}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold mb-1 text-white">{step.title}</h3>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{step.desc}</p>
                  {step.badge && (
                    <span className="mt-2 inline-block text-[10px] bg-primary/15 text-primary px-2 py-0.5 rounded-full font-semibold border border-primary/20">
                      🏆 {step.badge}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;