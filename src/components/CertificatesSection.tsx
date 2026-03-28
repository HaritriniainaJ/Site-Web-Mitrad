import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import certsBg from "@/assets/certs-bg.png";

const certImages = Array.from({ length: 60 }, (_, i) => {
  try {
    return new URL(`../assets/testimonials/${i + 1}.png`, import.meta.url).href;
  } catch {
    return null;
  }
});

const certs = Array.from({ length: 60 }, (_, i) => ({
  img: certImages[i],
}));

const phrases = [
  "Grâce à MITrad, j'ai enfin débloqué mon capital 🚀",
  "De zéro à trader financé en 90 jours 💪",
  "La méthode qui m'a tout changé ✨",
  "Enfin financé après des mois de galère 🔥",
  "MITrad m'a donné les clés du succès 🗝️",
  "Challenge validé. Objectif atteint ✓",
  "Le coaching qui fait vraiment la différence 🎯",
  "Funded trader. Merci MITrad Academy 🏆",
  "J'ai arrêté de perdre. Je performe maintenant 📈",
  "Ce que j'aurais voulu avoir dès le début 💡",
  "Enfin une méthode qui marche vraiment 🙌",
  "Mon premier financement grâce à MITrad 🎉",
  "La formation qui m'a sorti de l'amateurisme 💎",
  "MITrad Academy, meilleur investissement de ma vie 🌟",
  "Du rêve à la réalité en moins de 3 mois ⚡",
  "J'avais abandonné. MITrad m'a redonné confiance 💙",
  "Trader professionnel. C'est maintenant ma réalité 🔑",
  "La communauté qui pousse toujours vers le haut 🤝",
  "Méthode ICT + coaching = résultats garantis 📊",
  "Merci MITrad pour ce changement de vie total 🙏",
];

const useCounter = (target: number, duration: number, start: boolean) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
};

const stats = [
  { label: "Élèves déjà financés", target: 70, suffix: "%+", prefix: "",  unit: "" },
  { label: "Capital financé",      target: 2,  suffix: "M+", prefix: "$", unit: "" },
  { label: "Pour être financé",    target: 90, suffix: "",   prefix: "",  unit: " jours" },
];

const StatCounter = ({ stat, start }: { stat: typeof stats[0]; start: boolean }) => {
  const count = useCounter(stat.target, 2000, start);
  return (
    <div className="text-center">
      <div className="font-display text-3xl md:text-4xl font-black text-white mb-1">
        <span className="text-primary">{stat.prefix}</span>
        {count}
        <span className="text-primary">{stat.suffix}</span>
        {stat.unit && <span className="text-lg text-white/60 ml-1">{stat.unit}</span>}
      </div>
      <div className="text-[11px] text-white/40 font-mono tracking-wide uppercase">{stat.label}</div>
    </div>
  );
};

const CertCard = ({ cert, index }: { cert: typeof certs[0]; index: number }) => (
  <div className="group flex-shrink-0 w-56 mx-2.5 rounded-2xl overflow-hidden border border-white/[0.08] bg-black/60 backdrop-blur-sm
    hover:border-primary/40 hover:shadow-xl hover:shadow-primary/15 hover:-translate-y-1 transition-all duration-400 cursor-default">
    <div className="relative w-full bg-[#060b14] flex items-center justify-center overflow-hidden"
      style={{ minHeight: "155px", maxHeight: "215px" }}
    >
      {cert.img ? (
        <img
          src={cert.img}
          alt="Certificat MITrad Academy"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          style={{ maxHeight: "215px" }}
          loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      ) : (
        <div className="w-full h-40 flex items-center justify-center">
          <span className="text-white/10 text-4xl">📄</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-green-500/90 backdrop-blur-sm px-2 py-0.5 rounded-full">
        <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="none">
          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-[9px] text-white font-black tracking-wider">VÉRIFIÉ</span>
      </div>
    </div>
    <div className="px-3 py-2.5">
      <p className="text-[10px] text-white/40 font-mono leading-relaxed line-clamp-2">
        {phrases[index % phrases.length]}
      </p>
    </div>
  </div>
);

const CertificatesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const row1 = [...certs.slice(0, 30), ...certs.slice(0, 30)];
  const row2 = [...certs.slice(30),    ...certs.slice(30)];

  return (
    <section id="certificates" className="relative overflow-hidden" ref={ref}>

      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={certsBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          initial={{ scale: 1.06 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 section-padding">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="max-w-7xl mx-auto text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400 font-bold tracking-widest uppercase">Résultats vérifiés · Preuves réelles</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Ils l'ont fait.{" "}
            <span className="gradient-text">Pourquoi pas toi ?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            Des preuves réelles. Des résultats concrets. Pas des promesses.
          </p>
        </motion.div>

        {/* ── Compteurs animés ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mb-14"
        >
          <div className="grid grid-cols-3 gap-4 rounded-2xl border border-white/[0.08] bg-black/50 backdrop-blur-sm p-6">
            {stats.map((s, i) => (
              <div key={s.label}>
                <StatCounter stat={s} start={inView} />
                {i < stats.length - 1 && <div className="hidden" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Marquees ── */}
        <div className="relative space-y-4">
          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {row1.map((c, i) => <CertCard key={`r1-${i}`} cert={c} index={i} />)}
          </div>
          <div className="relative h-px mx-8">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="absolute inset-0 blur-sm bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
          <div className="flex animate-marquee-reverse hover:[animation-play-state:paused]">
            {row2.map((c, i) => <CertCard key={`r2-${i}`} cert={c} index={i + 30} />)}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CertificatesSection;