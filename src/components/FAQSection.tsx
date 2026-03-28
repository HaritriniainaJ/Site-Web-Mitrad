import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Quelle offre choisir si je suis débutant complet ?",
    a: "L'offre Entry est parfaite pour commencer : tu accèdes à tout le contenu structuré (Mindset, ICT, Orderflow, Trading IA) sans engagement de coaching. Si tu veux un accompagnement personnalisé dès le départ, l'offre Academy est idéale.",
  },
  {
    q: "Quelle est la différence entre Academy et Academy-DOM ?",
    a: "Academy couvre l'ensemble du programme (ICT, Orderflow, Footprint, Coaching 1v1). Academy-DOM est spécialisé à 100% sur le carnet d'ordres (DOM) pour du scalping ultra-précis en sessions courtes de 30 min à 2h.",
  },
  {
    q: "Est-ce que je peux payer en crypto ?",
    a: "Oui ! Nous acceptons Bitcoin, Ethereum et d'autres cryptomonnaies en plus des paiements par carte bancaire (Visa, Mastercard).",
  },
  {
    q: "Comment se passe le suivi 1v1 ?",
    a: "Un coach dédié est assigné à ton profil. Il analyse tes trades, identifie tes patterns d'erreurs, et te guide personnellement via des sessions régulières en visio + feedback écrit sur ton journal de trading.",
  },
  {
    q: "C'est quoi une Prop Firm ?",
    a: "Une Prop Firm (Proprietary Trading Firm) te fournit du capital pour trader. Tu passes un challenge, et si tu réussis, tu trades avec leur argent et tu gardes une partie des profits (payout). Notre programme t'accompagne jusqu'au payout.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding relative" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Questions <span className="gradient-text">fréquentes.</span>
          </h2>
          <p className="text-muted-foreground">
            Tu as d'autres questions ? Consulte notre page FAQ complète.
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
            >
              <AccordionItem value={`faq-${i}`} className="glass rounded-xl border-white/[0.06] px-4">
                <AccordionTrigger className="text-sm font-semibold text-left hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>

        <div className="text-center mt-8">
          <Link to="/faq" className="text-primary text-sm font-semibold hover:underline">
            Voir toutes les questions →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
