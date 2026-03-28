import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingParticles from "@/components/FloatingParticles";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Quelle offre choisir si je suis débutant complet ?", a: "L'offre Entry est parfaite pour commencer : tu accèdes à tout le contenu structuré sans engagement de coaching. Si tu veux un accompagnement personnalisé dès le départ, l'offre Academy est idéale." },
  { q: "Quelle est la différence entre Academy et Academy-DOM ?", a: "Academy couvre l'ensemble du programme (ICT, Orderflow, Footprint, Coaching 1v1). Academy-DOM est spécialisé à 100% sur le carnet d'ordres pour du scalping ultra-précis." },
  { q: "Combien de temps faut-il consacrer au trading chaque jour ?", a: "Avec notre programme Price Action & Orderflow, 30 minutes par session suffisent. Le programme Academy-DOM est conçu pour des sessions de 30 min à 2h max." },
  { q: "Est-ce que je peux payer en crypto ?", a: "Oui ! Nous acceptons Bitcoin, Ethereum et d'autres cryptomonnaies en plus des paiements par carte bancaire." },
  { q: "C'est quoi une Prop Firm et pourquoi c'est important ?", a: "Une Prop Firm te fournit du capital pour trader (50K à 200K+). Tu passes un challenge, et si tu réussis, tu trades avec leur argent et tu gardes une partie des profits." },
  { q: "Comment se passe le suivi 1v1 ?", a: "Un coach dédié analyse tes trades, identifie tes patterns d'erreurs, et te guide via des sessions régulières en visio + feedback écrit sur ton journal." },
  { q: "Est-ce que le Journal PRO est vraiment gratuit ?", a: "Oui, le Journal PRO est offert gratuitement à tous les membres de l'Academy et Academy-DOM. Il inclut un suivi complet avec analytics et mentor IA." },
  { q: "Quand ont lieu les live tradings ?", a: "Les sessions de live trading ont lieu chaque jour de marché, aux horaires d'ouverture des sessions Londres et New York." },
  { q: "Y a-t-il un engagement minimum ?", a: "L'offre Entry est un paiement unique sans engagement. Les offres Academy et Academy-DOM sont disponibles en 6 mois ou 1 an." },
  { q: "Comment rejoindre la communauté gratuite ?", a: "Tu peux rejoindre notre communauté gratuitement via l'offre Free. Tu auras accès au groupe de traders et aux ressources de base." },
  { q: "Les résultats montrés sont-ils garantis ?", a: "Non. Le trading comporte des risques. Les résultats affichés sont des performances individuelles passées qui ne garantissent pas les résultats futurs." },
  { q: "Puis-je passer d'une offre Entry à Academy plus tard ?", a: "Oui, tu peux upgrader à tout moment. Le montant de ton offre Entry sera déduit du prix de l'Academy." },
  { q: "Le programme convient-il aux traders déjà expérimentés ?", a: "Absolument. L'Academy-DOM et les modules Orderflow avancés sont conçus pour les traders qui veulent affiner leur edge." },
  { q: "Quels marchés sont couverts ?", a: "Nous couvrons les Futures (NQ, ES), le Forex et les CFD (Gold, Indices). Les méthodes ICT et Orderflow s'appliquent à tous ces marchés." },
  { q: "Comment contacter mon coach dédié ?", a: "Ton coach est disponible via Telegram et via la plateforme de coaching. Tu peux réserver des sessions directement depuis ton espace membre." },
];

const FAQPage = () => (
  <div className="relative min-h-screen bg-background text-foreground">
    <FloatingParticles />
    <Navbar />
    <main className="pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Toutes vos questions. <span className="gradient-text">Toutes nos réponses.</span>
          </h1>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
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

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Une question non listée ?</p>
          <a href="#" className="btn-glow inline-block">
            Contactez-nous sur Telegram →
          </a>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default FAQPage;
