import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingParticles from "@/components/FloatingParticles";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "Risques généraux",
    text: "Le trading de produits financiers dérivés (CFD, Futures, Options) comporte un risque très élevé de perte en capital, pouvant dépasser votre investissement initial. Ces instruments sont complexes et ne conviennent pas à tous les investisseurs.",
  },
  {
    title: "Performances passées",
    text: "Les performances et résultats affichés sur ce site (equity curves, certificats, témoignages) sont des résultats individuels passés. Ils ne constituent en aucun cas une garantie de résultats futurs. Chaque trader est différent et les résultats varient selon les conditions de marché, le capital, l'expérience et la discipline de chaque individu.",
  },
  {
    title: "Nature éducative",
    text: "Le contenu proposé par MITrad Academy est exclusivement à visée éducative et informative. Il ne constitue pas un conseil en investissement, une recommandation financière ou une incitation à trader. MITrad Academy n'est pas un conseiller financier agréé.",
  },
  {
    title: "Responsabilité",
    text: "Vous êtes seul responsable de vos décisions de trading et de gestion de votre capital. MITrad Academy ne pourra être tenu responsable des pertes financières résultant de l'application des méthodes enseignées.",
  },
  {
    title: "Capital à risque",
    text: "Ne tradez jamais avec de l'argent que vous ne pouvez pas vous permettre de perdre. Assurez-vous de bien comprendre les risques avant de commencer à trader.",
  },
];

const Avertissement = () => (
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
            Avertissement sur les risques liés au <span className="gradient-text">trading</span>
          </h1>
        </motion.div>

        <div className="space-y-8">
          {sections.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="font-display text-xl font-bold mb-3 text-primary">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Avertissement;
