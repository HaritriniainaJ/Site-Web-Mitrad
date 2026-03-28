import { useState } from "react";
import Navbar from "@/components/Navbar";

const Signaux = () => {
const [currency, setCurrencyState] = useState<"intl" | "mg">("mg");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-24 relative overflow-hidden pt-32">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] bg-primary/5 blur-[130px] rounded-full -z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">

          {/* HEADER */}
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-6xl font-black mb-4 text-foreground leading-tight tracking-tight">
              Investis dans ta{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Rentabilité
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Choisis la durée. Engage-toi. Progresse.
            </p>
          </div>

          {/* CURRENCY SWITCHER */}
          <div className="flex flex-col items-center mb-12 gap-3">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
              Sélectionne ta région
            </p>
            <div className="flex items-stretch gap-1.5 bg-card border border-border rounded-2xl p-1.5 shadow-lg">
              <button
                onClick={() => setCurrencyState("intl")}
                aria-pressed={currency === "intl"}
                className={`flex items-center gap-3 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 border ${
                  currency === "intl"
                    ? "bg-primary text-white border-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="text-xl">🌍</span>
                <span className="flex flex-col items-start leading-none gap-0.5">
                  <span>International</span>
                  <span className="text-[10px] font-normal opacity-60">USD · Carte / Crypto</span>
                </span>
              </button>
              <button
                onClick={() => setCurrencyState("mg")}
                aria-pressed={currency === "mg"}
                className={`flex items-center gap-3 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 border ${
                  currency === "mg"
                    ? "bg-primary text-white border-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="text-xl">🇲🇬</span>
                <span className="flex flex-col items-start leading-none gap-0.5">
                  <span>Madagascar</span>
                  <span className="text-[10px] font-normal opacity-60">Ariary · Mobile Money</span>
                </span>
              </button>
            </div>
          </div>

          {/* PRICING CARDS */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">

            {/* CARD 1 : 3 MOIS */}
            <div className="rounded-3xl p-7 flex flex-col border border-border bg-card hover:-translate-y-1 transition-transform duration-300 h-full">
              <div className="mb-1">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-4">
                  3 MOIS
                </span>
                <h3 className="text-2xl font-black text-foreground mb-1">Signaux VIP</h3>
                <p className="text-xs text-muted-foreground mb-5">Valide la méthode. Affine ta discipline.</p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-foreground">
                    {currency === "intl" ? "$69.99" : "199.000 Ar"}
                  </span>
                </div>
              </div>
              <ul className="space-y-3.5 mb-8 flex-1">
                {["1 à 3 Signaux / Jour", "Morning snapshot Fonda & Markups", "Signaux automatisables Trade Copier", "Support Telegram"].map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-muted-foreground items-start">
                    <span className="text-primary mt-0.5 font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>
              <div className="space-y-2.5 mt-auto">
                {currency === "intl" ? (
                  <>
                    <a href="https://whop.com/traderight-mg/traderightmg-monthly-vip-signals" target="_blank" rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-all shadow-md text-sm">
                      Payer par Carte (Whop)
                    </a>
                    <a href="https://t.me/traderightmg_mitrad_bot" target="_blank" rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-all text-sm font-bold">
                      Payer en Crypto (Telegram)
                    </a>
                  </>
                ) : (
                  <a href="https://t.me/traderightmg_mitrad_bot" target="_blank" rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all text-sm bg-white/10 border border-white/30 text-white hover:bg-white/20">
                    Payer par Mobile Money
                  </a>
                )}
              </div>
            </div>

            {/* CARD 2 : 6 MOIS */}
            <div className={`relative rounded-3xl p-[1.5px] shadow-[0_0_60px_rgba(14,165,233,0.2)] ${
              currency === "mg"
                ? "bg-gradient-to-b from-[#E8192C] via-[#b01020] to-[#8a0018]"
                : "bg-gradient-to-b from-primary via-blue-400 to-primary/50"
            } transition-all duration-500`}>
              <div className="bg-card rounded-[22px] p-7 flex flex-col h-full">
                <div className="mb-1">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border mb-4 ${
                    currency === "mg"
                      ? "bg-red-500/15 text-red-400 border-red-500/30"
                      : "bg-primary/15 text-primary border-primary/25"
                  }`}>
                    6 MOIS
                  </span>
                  <h3 className={`text-2xl font-black mb-1 bg-clip-text text-transparent bg-gradient-to-r ${
                    currency === "mg" ? "from-[#ff6b79] to-[#E8192C]" : "from-primary to-blue-400"
                  }`}>
                    TradeRight ELITE
                  </h3>
                  <p className="text-xs text-muted-foreground mb-5">Le meilleur équilibre. Signaux + outils pro.</p>
                  <div className="mb-6">
                    <span className="text-4xl font-black text-foreground">
                      {currency === "intl" ? "$119.99" : "299.000 Ar"}
                    </span>
                  </div>
                </div>
                <div className="bg-red-500/10 border border-red-500/25 p-3 rounded-xl mb-5 text-center">
                  <p className="text-xs font-black text-red-400">🎁 INCLUS : App Journal Pro</p>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1">
                  {["TOUT le pack VIP", "Communauté Privée Elite", "Analyse approfondie", "Décryptage sur demande"].map((f, i) => (
                    <li key={f} className={`flex gap-3 text-sm items-start ${i === 0 ? "text-foreground font-bold" : "text-muted-foreground"}`}>
                      <span className="text-primary mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="space-y-2.5 mt-auto">
                  {currency === "intl" ? (
                    <>
                      <a href="https://whop.com/traderightmg-elite/traderightmg-elite-6m" target="_blank" rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary to-blue-400 text-white font-black hover:brightness-110 transition-all shadow-xl text-sm">
                        Payer par Carte (Whop)
                      </a>
                      <a href="https://t.me/traderightmg_mitrad_bot" target="_blank" rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-primary/30 text-primary hover:bg-primary/10 transition-all text-sm font-bold">
                        Payer en Crypto (Telegram)
                      </a>
                    </>
                  ) : (
                    <a href="https://t.me/traderightmg_mitrad_bot" target="_blank" rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-black hover:brightness-110 transition-all shadow-xl text-sm text-white bg-gradient-to-r from-[#E8192C] to-[#c41223]">
                      Payer par Mobile Money
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* CARD 3 : 12 MOIS */}
            <div className={`relative rounded-3xl p-[1.5px] shadow-[0_0_60px_rgba(16,185,129,0.2)] ${
              currency === "mg"
                ? "bg-gradient-to-b from-[#007A3D] via-[#005c2e] to-[#003d1e]"
                : "bg-gradient-to-b from-emerald-400 via-primary to-emerald-400/50"
            } transition-all duration-500 h-full`}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
                <span className={`px-5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest text-white shadow-lg ${
                  currency === "mg"
                    ? "bg-gradient-to-r from-[#007A3D] to-[#009e50] shadow-green-500/30"
                    : "bg-gradient-to-r from-emerald-400 to-primary shadow-emerald-500/30"
                }`}>
                  🏆 BEST VALUE
                </span>
              </div>
              <div className="bg-card rounded-[22px] p-7 flex flex-col h-full">
                <div className="mb-1">
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
                    12 MOIS
                  </span>
                  <h3 className={`text-2xl font-black mb-1 ${
                    currency === "mg" ? "text-emerald-400" : "text-foreground"
                  }`}>
                    TradeRight ELITE
                  </h3>
                  <p className="text-xs text-muted-foreground mb-5">L'engagement total. Le maximum de progression.</p>
                  <div className="mb-6">
                    <span className="text-4xl font-black text-foreground">
                      {currency === "intl" ? "$199.99" : "499.000 Ar"}
                    </span>
                  </div>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/25 p-3 rounded-xl mb-5 text-center">
                  <p className="text-xs font-black text-emerald-400">🎁 INCLUS : App Journal Pro</p>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1">
                  {["TOUT le pack VIP", "Communauté Privée Elite", "Analyse approfondie", "Décryptage sur demande"].map((f, i) => (
                    <li key={f} className={`flex gap-3 text-sm items-start ${i === 0 ? "text-foreground font-bold" : "text-muted-foreground"}`}>
                      <span className="text-emerald-400 mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="space-y-2.5 mt-auto">
                  {currency === "intl" ? (
                    <>
                      <a href="https://whop.com/traderightmg-elite/traderightmg-elite" target="_blank" rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-primary text-white font-black hover:brightness-110 transition-all shadow-lg text-sm">
                        Payer par Carte (Whop)
                      </a>
                      <a href="https://t.me/traderightmg_mitrad_bot" target="_blank" rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border text-muted-foreground hover:border-emerald-500/40 hover:text-emerald-400 transition-all text-sm font-bold">
                        Payer en Crypto (Telegram)
                      </a>
                    </>
                  ) : (
                    <a href="https://t.me/traderightmg_mitrad_bot" target="_blank" rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-black hover:brightness-110 transition-all shadow-lg text-sm text-white bg-gradient-to-r from-[#007A3D] to-[#005c2e]">
                      Payer par Mobile Money
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Signaux;