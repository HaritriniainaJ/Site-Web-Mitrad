import { motion } from "framer-motion";
import { useState } from "react";
import minuature from "@/assets/minuaturepresentation.png";
import heroBg from "@/assets/hero-bg.png";

const marqueeItems = [
  "ICT Methodology", "Orderflow", "Bookmap", "Footprint", "Scalping DOM",
  "Trading IA", "Prop Firm Ready", "Mindset", "Smart Money", "Price Action"
];

const YOUTUBE_ID = "x1-Z-SMR8nE";

const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="accueil" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">

      {/* ── Image de fond salle de marché ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
        />
        {/* Overlay sombre pour lisibilité */}
        <div className="absolute inset-0 bg-black/65" />
        {/* Fondu gauche pour le texte */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/60 to-transparent" />
        {/* Fondu bas */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Background gradient mesh par dessus */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-12 md:py-20">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-muted-foreground">Coachs +5 ans d'expériences — Traders Financés | Résultats Réels</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
              Arrête de perdre.
              <br />
              Commence à{" "}
              <span className="gradient-text">performer.</span>
            </h1>

            <p className="text-muted-foreground text-base md:text-lg max-w-xl mb-8 leading-relaxed">
              MITrad Academy — Le seul accompagnement trading qui part de <strong className="text-foreground">TES problèmes</strong>, pas d'un programme générique. Futures, CFD, Orderflow, ICT — avec un coach dédié.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#offres" className="btn-glow text-center">
                Rejoindre l'Academy
              </a>
              <a href="#diagnostic" className="btn-outline-glow text-center">
                Réserver un Call Gratuit
              </a>
            </div>

            <p className="text-xs text-muted-foreground/60 max-w-md">
              ⚠️ Le trading comporte un risque de perte en capital. Contenu éducatif uniquement.
            </p>
          </motion.div>

          {/* Right - Video + Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            {/* Video Container */}
            <div className="relative w-64 md:w-72 aspect-[9/16] glass-strong rounded-2xl overflow-hidden glow-border">
              {!isPlaying ? (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 w-full h-full group"
                  aria-label="Lancer la vidéo de présentation MITrad Academy"
                >
                  <img
                    src={minuature}
                    alt="Présentation MITrad Academy"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg shadow-primary/40 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <svg className="w-6 h-6 text-white fill-white translate-x-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-xs text-white/80 font-medium tracking-wide">
                      ▶ Présentation MITrad Academy
                    </span>
                  </div>
                </button>
              ) : (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title="Présentation MITrad Academy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {/* Floating Cards */}
            <motion.div
              className="absolute -left-4 md:-left-12 top-8 glass px-4 py-3 rounded-xl animate-float"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <span className="text-sm font-semibold">✅ +70% traders déja financé</span>
            </motion.div>

            <motion.div
              className="absolute -right-4 md:-right-12 top-1/3 glass px-4 py-3 rounded-xl animate-float-delayed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <span className="text-sm font-semibold">📈 Live Trading Quotidien</span>
            </motion.div>

            <motion.div
              className="absolute -left-4 md:-left-8 bottom-16 glass px-4 py-3 rounded-xl animate-float"
              style={{ animationDelay: "2s" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
            >
              <span className="text-sm font-semibold">🤝 Accompagnement Réel</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 border-t border-b border-white/[0.06] py-4 overflow-hidden mt-8">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-6 text-sm text-muted-foreground font-display">
              <span className="text-primary mr-2">●</span>{item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;