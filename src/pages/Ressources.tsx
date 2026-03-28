import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingParticles from "@/components/FloatingParticles";
import Footer from "@/components/Footer";
import gratuitBg from "@/assets/gratuit.png";

const WHOP_LINK = "https://whop.com/joined/mitrad-academie/products/furum-mitrad/";

const contentPillars = [
  { icon: "📈", label: "ICT / Smart Money"   },
  { icon: "🔁", label: "Orderflow"           },
  { icon: "🧠", label: "Mindset"             },
  { icon: "🏦", label: "Prop Firm"           },
  { icon: "🎥", label: "Replay"              },
  { icon: "📊", label: "Price Action"        },
  { icon: "⚡", label: "Structure de marché" },
  { icon: "🎯", label: "Gestion du risque"   },
];

const perks = [
  { icon: "📈", title: "Bases ICT / Smart Money", desc: "Les fondamentaux pour lire le marché comme un institutionnel. Une base solide avant de passer au niveau avancé." },
  { icon: "🔁", title: "Bases Orderflow",          desc: "Comprendre le flux d'ordres pour ne plus trader à l'aveugle. Les concepts essentiels pour débuter correctement." },
  { icon: "🏦", title: "Bases Prop Firm",          desc: "Tout ce qu'il faut savoir pour tenter un challenge. Les règles, les erreurs à éviter, les premières étapes." },
  { icon: "🎥", title: "Replay",                   desc: "Sessions réelles enregistrées pour observer, comprendre et progresser à ton rythme." },
];

/* ══════════════════════════  PAGE  ══════════════════════════════════════════ */
const Ressources = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <FloatingParticles />
      <Navbar />

      <main className="pt-24 pb-16 px-4 md:px-8" ref={ref}>
        <div className="max-w-6xl mx-auto">

          {/* ── Hero ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-green-400 font-bold tracking-widest uppercase">
                100% Gratuit — Aucune carte requise
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-5 leading-tight">
              Ressources Gratuites <span className="gradient-text">MITrad</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Des bases que <strong className="text-white">95% des formations font payer</strong> plusieurs centaines de dollars.
              Chez MITrad, tout est accessible immédiatement, sans conditions.
            </p>
          </motion.div>

          {/* ── Bloc principal ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden border border-white/[0.07] mb-12"
            style={{
              background: "linear-gradient(135deg, rgba(10,10,18,0.98) 0%, rgba(5,8,20,0.99) 100%)",
              boxShadow: "0 40px 100px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Lignes déco haut/bas */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

            <div className="grid md:grid-cols-2 items-stretch">

              {/* ════════════ GAUCHE — mains + cercle 0$ ════════════ */}
              <div
                className="relative border-r border-white/[0.05] overflow-hidden"
                style={{ minHeight: 420 }}
              >
                {/* Background image trading — couvre tout */}
                <img
                  src={gratuitBg}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ opacity: 0.4 }}
                />
                {/* Overlay dégradé pour lisibilité */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to right, rgba(5,8,20,0.45) 0%, rgba(5,8,20,0.1) 50%, rgba(5,8,20,0.6) 100%)",
                  }}
                />
                {/* 0$ centré */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex items-center justify-center rounded-full"
                    style={{
                      width: 150,
                      height: 150,
                      background: "linear-gradient(145deg, rgba(59,130,246,0.22), rgba(59,130,246,0.05))",
                      border: "1.5px solid rgba(59,130,246,0.4)",
                      boxShadow: "0 0 70px rgba(59,130,246,0.3), inset 0 1px 0 rgba(255,255,255,0.08)",
                    }}
                  >
                    <div className="absolute inset-0 rounded-full animate-ping" style={{ background: "rgba(59,130,246,0.06)", animationDuration: "3s" }} />
                    <div className="absolute rounded-full border" style={{ width: 116, height: 116, borderColor: "rgba(255,255,255,0.05)" }} />
                    <span className="relative z-10 font-display font-black text-white" style={{ fontSize: 38, letterSpacing: "-0.02em" }}>0$</span>
                  </motion.div>
                </div>
              </div>

              {/* ════════════ DROITE — perks + CTA ════════════ */}
              <div className="p-8 md:p-10 flex flex-col justify-center gap-6">
                <div>
                  <p className="text-[10px] font-mono font-bold text-primary uppercase tracking-widest mb-4">
                    Les bases — pour bien commencer
                  </p>
                  <div className="space-y-3">
                    {perks.map((p, i) => (
                      <motion.div
                        key={p.title}
                        initial={{ opacity: 0, x: 20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + i * 0.08 }}
                        className="flex items-start gap-3 group"
                      >
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg transition-transform duration-300 group-hover:scale-110"
                          style={{
                            background: "rgba(59,130,246,0.08)",
                            border: "1px solid rgba(59,130,246,0.15)",
                          }}
                        >
                          {p.icon}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white/90">{p.title}</p>
                          <p className="text-xs text-white/35 leading-relaxed">{p.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* CTA */}
                <div className="flex flex-col gap-3">
                  <motion.a
                    href={WHOP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="block w-full text-center py-4 rounded-2xl font-bold text-base text-white"
                    style={{
                      background: "linear-gradient(135deg, rgb(37,99,235), rgb(59,130,246), rgb(37,99,235))",
                      backgroundSize: "200% auto",
                      boxShadow: "0 8px 40px rgba(59,130,246,0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.backgroundPosition = "right center";
                      el.style.boxShadow = "0 12px 50px rgba(59,130,246,0.55), inset 0 1px 0 rgba(255,255,255,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.backgroundPosition = "left center";
                      el.style.boxShadow = "0 8px 40px rgba(59,130,246,0.4), inset 0 1px 0 rgba(255,255,255,0.15)";
                    }}
                  >
                    🎁 Accéder aux bases gratuitement →
                  </motion.a>

                  <p
                    className="text-center text-xs font-medium py-2.5 px-4 rounded-xl"
                    style={{
                      background: "rgba(245,158,11,0.07)",
                      border: "1px solid rgba(245,158,11,0.15)",
                      color: "rgba(245,158,11,0.75)",
                    }}
                  >
                    💡 Pour aller plus loin — rejoins l'<strong className="text-amber-400">Academy Premium</strong> avec suivi 1v1 et contenu avancé.
                  </p>

                  <div className="flex items-center justify-center gap-4 text-[10px] text-white/25 font-mono">
                    <span className="flex items-center gap-1">
                      <span className="text-green-400">✓</span> Accès immédiat
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-green-400">✓</span> Sans inscription
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-green-400">✓</span> Sans carte
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* ── Pills catégories ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {contentPillars.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.75 + i * 0.05 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-white/40 hover:text-white/70 transition-all duration-200 cursor-default"
                style={{
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Ressources;