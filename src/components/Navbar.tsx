import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Offres", href: "/#offres" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Signaux", href: "/signaux" },      // ← nouveau
  { label: "Ressources", href: "/ressources" },
  { label: "FAQ", href: "/faq" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const handleClick = (href: string) => {
    if (href.startsWith("/#")) {
      if (location.pathname !== "/") {
        window.location.href = href;
      } else {
        const el = document.getElementById(href.slice(2));
        el?.scrollIntoView({ behavior: "smooth" });
      }
    }
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-2xl border-b border-white/[0.06]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center">
            <span className="text-xl md:text-2xl font-display font-bold text-foreground">MITrad</span>
            <span className="text-xl md:text-2xl font-display font-bold text-primary">Academy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.href.startsWith("/#") ? (
              <button
                key={link.label}
                onClick={() => handleClick(link.href)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            )
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleClick("/#offres")}
            className="btn-glow text-sm py-2.5 px-6"
          >
            Rejoindre
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background/95 backdrop-blur-2xl border-t border-white/[0.06] px-4 py-6 space-y-4"
        >
          {navLinks.map((link) => (
            link.href.startsWith("/#") ? (
              <button
                key={link.label}
                onClick={() => handleClick(link.href)}
                className="block w-full text-left text-muted-foreground hover:text-foreground py-2"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="block text-muted-foreground hover:text-foreground py-2"
              >
                {link.label}
              </Link>
            )
          ))}
          <button onClick={() => handleClick("/#offres")} className="btn-glow w-full text-center py-3 mt-4">
            Rejoindre
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
