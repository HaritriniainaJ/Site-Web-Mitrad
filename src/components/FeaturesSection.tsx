import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

import feature1 from "@/assets/feature1.png";
import feature2 from "@/assets/feature2.png";
import feature3 from "@/assets/feature3.png";
import feature4 from "@/assets/feature4.png";
import feature5 from "@/assets/feature5.png";
import feature6 from "@/assets/feature6.png";
import feature7 from "@/assets/feature7.png";
import feature8 from "@/assets/feature8.png";
import feature9 from "@/assets/feature9.png";

const features = [
  {
    num: "01",
    title: "Journal PRO Intuitif",
    text: "Offert gratuitement à tous les membres. Suivi complet de tes trades.",
    tag: "GRATUIT",
    tagColor: "text-green-400 border-green-400/30 bg-green-400/10",
    image: feature1,
  },
  {
    num: "02",
    title: "Coaching 1v1 Personnalisé",
    text: "Ton coach connaît ton profil et booste ton apprentissage.",
    tag: "ACADEMY",
    tagColor: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    image: feature2,
  },
  {
    num: "03",
    title: "Live Trading Quotidien",
    text: "Suis nos coachs en temps réel chaque jour de marché.",
    tag: "ACADEMY",
    tagColor: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    image: feature3,
  },
  {
    num: "04",
    title: "Recap Trade Vidéo",
    text: "Chaque trade expliqué en vidéo pour que tu comprennes le pourquoi.",
    tag: "ACADEMY",
    tagColor: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    image: feature4,
  },
  {
    num: "05",
    title: "Communauté Ultra-Active",
    text: "Cercle de traders motivés, entraide permanente.",
    tag: "GRATUIT",
    tagColor: "text-green-400 border-green-400/30 bg-green-400/10",
    image: feature5,
  },
  {
    num: "06",
    title: "Outils de Backtesting",
    text: "Offerts gratuitement. Valide ta stratégie avant de risquer.",
    tag: "GRATUIT",
    tagColor: "text-green-400 border-green-400/30 bg-green-400/10",
    image: feature6,
  },
  {
    num: "07",
    title: "Outils Orderflow",
    text: "Accès aux outils Orderflow avec guide pas à pas inclus.",
    tag: "ACADEMY",
    tagColor: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    image: feature7,
  },
  {
    num: "08",
    title: "Scalping 100% Carnet d'Ordre",
    text: "Scalpe en 30 min-2h max. Basé 100% sur la lecture du carnet d'ordres.",
    tag: "ACADEMY",
    tagColor: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    image: feature8,
  },
  {
    num: "09",
    title: "Accès Prop Firm",
    text: "On t'accompagne jusqu'au payout de ta prop firm.",
    tag: "ACADEMY",
    tagColor: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    image: feature9,
  },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  const current = features[active];

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background ambiance */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Tout ce dont tu as besoin pour{" "}
            <span className="gradient-text">performer.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Des outils pros, un coaching humain, une communauté qui avance.
          </p>
        </motion.div>

        {/* ── Layout principal : liste gauche + preview droite ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid lg:grid-cols-[1fr_1.2fr] gap-4 items-stretch"
        >

          {/* ── Colonne gauche : liste des features ── */}
          <div className="flex flex-col gap-1.5">
            {features.map((f, i) => (
              <button
                key={f.num}
                onClick={() => setActive(i)}
                className={`group relative w-full text-left rounded-xl px-4 py-3.5 flex items-center gap-4 transition-all duration-300 border
                  ${active === i
                    ? "border-primary/40 bg-primary/8 shadow-lg shadow-primary/10"
                    : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                  }`}
              >
                {/* Indicateur actif */}
                {active === i && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                {/* Numéro premium */}
                <span className={`font-mono text-[11px] font-bold flex-shrink-0 transition-colors duration-300 ${
                  active === i ? "text-primary" : "text-white/20 group-hover:text-primary/50"
                }`}>
                  {f.num}
                </span>

                {/* Titre */}
                <span className={`font-display text-sm font-semibold flex-1 transition-colors duration-300 ${
                  active === i ? "text-white" : "text-white/50 group-hover:text-white/70"
                }`}>
                  {f.title}
                </span>

                {/* Flèche active */}
                <span className={`text-primary transition-all duration-300 flex-shrink-0 ${
                  active === i ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                }`}>
                  →
                </span>
              </button>
            ))}
          </div>

          {/* ── Colonne droite : preview image + détail ── */}
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-black/40 backdrop-blur-sm min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col"
              >
                {/* Image */}
                <div className="relative flex-1 overflow-hidden">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay dégradé bas */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  {/* Numéro grand en filigrane */}
                  <span className="absolute top-4 right-5 font-mono text-[64px] font-black text-white/5 leading-none select-none">
                    {current.num}
                  </span>
                </div>

                {/* Contenu bas */}
                <div className="relative p-6 flex flex-col gap-3 bg-black/60">
                  <div className="flex items-center gap-3">
                    <span className="text-white/20 text-xs font-mono tracking-widest">
                      <span className="text-primary font-bold">{current.num}</span> / 09
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{current.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{current.text}</p>

                  {/* Progress dots */}
                  <div className="flex gap-1.5 mt-1">
                    {features.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActive(i)}
                        className={`h-0.5 rounded-full transition-all duration-300 ${
                          i === active ? "w-6 bg-primary" : "w-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;