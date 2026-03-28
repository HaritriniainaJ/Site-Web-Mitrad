import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, X } from "lucide-react";

const rows = [
  { critere: "Suivi 1v1 personnalisé",    mitrad: "Inclus",                autres: "Inexistant"            },
  { critere: "Basé sur TES problèmes",    mitrad: "Diagnostic initial",    autres: "Programme générique"   },
  { critere: "Journal PRO offert",        mitrad: "Gratuit membres",       autres: "Payant ailleurs"        },
  { critere: "Outils Orderflow inclus",   mitrad: "Guide pas à pas",       autres: "Non inclus"             },
  { critere: "Scalping DOM inclus",       mitrad: "100% Carnet d'ordre",   autres: "Non"                    },
  { critere: "Live Trading quotidien",    mitrad: "Chaque jour",           autres: "Rare"                   },
  { critere: "Accompagnement Prop Firm",  mitrad: "Jusqu'au payout",       autres: "Abandonné après vente"  },
  { critere: "Trading IA intégré",        mitrad: "Outils fournis",        autres: "Non"                    },
];

/* ══════  ANIMATED PILL  ════════════════════════════════════════════════════ */
const Pill = ({ color }: { color: "blue" | "red" }) => {
  const isBlue = color === "blue";
  const c = isBlue
    ? { glow: "rgba(59,130,246,0.7)", bg: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 50%, #60a5fa 100%)", shine: "rgba(255,255,255,0.35)" }
    : { glow: "rgba(239,68,68,0.7)",  bg: "linear-gradient(135deg, #991b1b 0%, #ef4444 50%, #fca5a5 100%)", shine: "rgba(255,255,255,0.25)" };

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      animate={{
        y: [0, -4, 0],
        rotate: isBlue ? [-2, 2, -2] : [2, -2, 2],
      }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: isBlue ? 0 : 0.8 }}
    >
      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full blur-lg"
        style={{ background: c.glow, opacity: 0.5 }}
        animate={{ opacity: [0.4, 0.75, 0.4], scale: [1, 1.15, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: isBlue ? 0 : 0.5 }}
      />

      {/* Pill body — inclinée 50deg */}
      <div
        className="relative w-8 h-16 rounded-full flex items-center justify-center overflow-hidden"
        style={{
          background: c.bg,
          boxShadow: `0 0 24px ${c.glow}, 0 0 8px ${c.glow}, inset 0 1px 0 ${c.shine}`,
          transform: "rotate(50deg)",
        }}
      >
        {/* Shine streak */}
        <motion.div
          className="absolute top-2 left-1.5 w-1.5 h-6 rounded-full"
          style={{ background: c.shine, filter: "blur(1px)" }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Center line */}
        <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: `${c.shine}60` }} />
      </div>
    </motion.div>
  );
};

/* ══════  COMPARISON SECTION  ═══════════════════════════════════════════════ */
const ComparisonSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>

      {/* ── Background ambiance ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-[120px]" style={{ background: "rgba(59,130,246,0.04)" }} />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full blur-[120px]" style={{ background: "rgba(239,68,68,0.04)" }} />
      </div>

      <div className="max-w-5xl mx-auto relative">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            La différence <span className="gradient-text">MITrad.</span>
          </h2>
          <p className="text-muted-foreground text-base">
            Deux chemins. Un seul choix intelligent.
          </p>
        </motion.div>

        {/* ── Table ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.02)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* ── Header row ── */}
          <div
            className="grid grid-cols-3 border-b"
            style={{ borderColor: "rgba(255,255,255,0.07)" }}
          >
            {/* Critère col */}
            <div className="p-5 flex items-center">
              <span className="text-xs font-bold uppercase tracking-[2px] text-white/25">Critère</span>
            </div>

            {/* MITrad col */}
            <div
              className="p-5 flex flex-col items-center justify-center gap-3 border-x"
              style={{ borderColor: "rgba(59,130,246,0.15)", background: "rgba(59,130,246,0.04)" }}
            >
              <Pill color="blue" />
              <div className="text-center">
                <p className="text-sm font-bold text-blue-400 tracking-wide">MITrad Academy</p>
                <p className="text-[10px] text-blue-400/40 uppercase tracking-widest mt-0.5">Le bon choix</p>
              </div>
            </div>

            {/* Autres col */}
            <div
              className="p-5 flex flex-col items-center justify-center gap-3"
              style={{ background: "rgba(239,68,68,0.03)" }}
            >
              <Pill color="red" />
              <div className="text-center">
                <p className="text-sm font-bold text-red-400/70 tracking-wide">Les autres</p>
                <p className="text-[10px] text-red-400/30 uppercase tracking-widest mt-0.5">Le reste du marché</p>
              </div>
            </div>
          </div>

          {/* ── Data rows ── */}
          {rows.map((row, i) => (
            <motion.div
              key={row.critere}
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
              className="grid grid-cols-3 border-b group"
              style={{
                borderColor: "rgba(255,255,255,0.04)",
                ...(i === rows.length - 1 ? { borderBottom: "none" } : {}),
              }}
            >
              {/* Critère */}
              <div
                className="p-4 flex items-center transition-colors duration-200 group-hover:bg-white/[0.015]"
              >
                <span className="text-sm text-white/60 font-medium">{row.critere}</span>
              </div>

              {/* MITrad */}
              <div
                className="p-4 flex items-center justify-start border-x transition-colors duration-200 group-hover:bg-blue-500/[0.05]"
                style={{ borderColor: "rgba(59,130,246,0.1)", background: "rgba(59,130,246,0.025)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}
                  >
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-sm text-blue-400 font-bold">{row.mitrad}</span>
                </div>
              </div>

              {/* Autres */}
              <div
                className="p-4 flex items-center justify-start transition-colors duration-200 group-hover:bg-red-500/[0.03]"
                style={{ background: "rgba(239,68,68,0.02)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)" }}
                  >
                    <X className="w-3 h-3 text-red-400" />
                  </div>
                  <span className="text-sm text-red-400/60">{row.autres}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          {/* Neuromarketing line */}
          <p className="text-sm text-white/35 mb-4 italic">
            Les traders qui réussissent n'ont pas plus de talent — ils ont juste pris la bonne décision plus tôt.
          </p>

          {/* CTA button avec pill bleue intégrée */}
          <motion.a
            href="#offres"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 60%, #60a5fa 100%)",
              boxShadow: "0 8px 32px rgba(59,130,246,0.45), 0 0 0 1px rgba(59,130,246,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
              color: "white",
            }}
          >
            {/* Animated shine */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)" }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
            />

            {/* Mini pill inclinée */}
            <span className="relative flex items-center justify-center w-5 h-9 rounded-full overflow-hidden flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #1e40af, #3b82f6, #93c5fd)",
                boxShadow: "0 0 10px rgba(59,130,246,0.8), inset 0 1px 0 rgba(255,255,255,0.3)",
                transform: "rotate(50deg)",
              }}
            >
              <div className="absolute top-1 left-0.5 w-1 h-3 rounded-full bg-white/40" style={{ filter: "blur(0.5px)" }} />
              <div className="absolute inset-x-0 top-1/2 h-px bg-white/20" />
            </span>

            <span className="relative">
              Choisir la pillule bleue — Rejoindre l'Academy →
            </span>
          </motion.a>

          <p className="text-xs text-white/20 mt-3 font-mono tracking-wide">
            Sans engagement · Accès immédiat · Support inclus
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default ComparisonSection;