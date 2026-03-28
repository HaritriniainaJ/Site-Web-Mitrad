import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import probleme1 from "@/assets/probleme1.png";
import probleme2 from "@/assets/probleme2.png";
import probleme3 from "@/assets/probleme3.png";

const problems = [
  {
    title: "Pas assez de capital pour trader sérieusement",
    text: "Tu veux scaler mais ton compte est trop petit ? On t'explique comment accéder à une Prop Firm et obtenir jusqu'à 100K+ de capital financé.",
    cta: "Voir comment →",
    image: probleme1,
    gradient: "from-red-500/20 to-transparent",
  },
  {
    title: "Tu trades mais tu n'es pas rentable",
    text: "Sans méthode structurée ni suivi, tu répètes les mêmes erreurs. Notre programme ICT + Orderflow te donne une edge réelle.",
    cta: "Découvrir →",
    image: probleme2,
    gradient: "from-orange-500/20 to-transparent",
  },
  {
    title: "Tu travailles à temps plein et n'as pas le temps",
    text: "Notre programme Scalping 100% carnet d'ordre est adapté pour toi, scalper 30 minutes-2h max par jour pendant la session US. Trader depuis n'importe où.",
    cta: "En savoir plus →",
    image: probleme3,
    gradient: "from-primary/20 to-transparent",
  },
];

const ProblemSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Pourquoi tu <span className="gradient-text">perds</span> encore ?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            La plupart des formations te donnent du contenu. Nous, on résout TES problèmes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass card-hover rounded-2xl overflow-hidden"
            >
              {/* Image de couverture */}
              <div className="h-48 relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-b ${p.gradient} mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.text}</p>

                <a href="#offres" className="text-primary text-sm font-semibold hover:underline">
                  {p.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;