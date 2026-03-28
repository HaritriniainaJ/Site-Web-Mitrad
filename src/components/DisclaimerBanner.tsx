import { Link } from "react-router-dom";

const DisclaimerBanner = () => (
  <section className="py-12 px-4 border-t border-white/[0.06]">
    <div className="max-w-4xl mx-auto text-center">
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        ⚠️ Le trading comporte un risque élevé de perte en capital. Les performances passées ne garantissent pas les résultats futurs. Contenu à visée éducative uniquement.
      </p>
      <Link to="/avertissement" className="text-primary text-sm hover:underline">
        Lire l'avertissement complet →
      </Link>
    </div>
  </section>
);

export default DisclaimerBanner;
