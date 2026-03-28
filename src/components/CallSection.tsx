import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import callImg from "@/assets/call.png";

const TELEGRAM_LINK = "https://t.me/Ratsimba";

const CallSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="diagnostic" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Texte ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm mb-6">
              🎯 DIAGNOSTIC GRATUIT
            </span>

            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              On analyse ton profil trader.{" "}
              <span className="gradient-text">Gratuitement.</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Réserve un appel de 30 min avec un de nos coachs. On identifie tes
              blocages et on te propose la meilleure offre pour TOI. Sans engagement.
            </p>

            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-block mb-4"
            >
              Réserver mon Call Gratuit →
            </a>

            <p className="text-sm text-muted-foreground">
              📱 Redirection Telegram • Réponse sous 24h • 100% Gratuit
            </p>
          </motion.div>

          {/* ── Image ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="relative"
          >
            <div className="glass-strong rounded-2xl overflow-hidden glow-border">
              <img
                src={callImg}
                alt="Appel coaching MITrad Academy"
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CallSection;