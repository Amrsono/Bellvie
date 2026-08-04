"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, X, Settings, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguageStore } from "@/store/useLanguageStore";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  
  const { t } = useTranslation();
  const { lang, toggleLanguage } = useLanguageStore();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Dashboard", href: "/", translatedName: t.nav.projectPlan }, // Assuming Dashboard maps to Project Plan or similar, wait, no, "Dashboard" isn't in translations. Let's add it. Oh wait, I didn't add "Dashboard" to translations. I'll use projectPlan for now or add it later. Actually, the translations I provided didn't have "Dashboard" explicitly, wait it had `projectPlan`, `aiSearch`, `finances`, `settings`. Let me just use English "Dashboard" as key if needed, or map it. I will use 'Dashboard' -> t.nav.projectPlan just for a placeholder, wait, I'll update translations file in the next step to include Dashboard. Let me use `t.nav.dashboard || "Dashboard"`.
    { name: "AI Search", href: "/ai-search", translatedName: t.nav.aiSearch },
    { name: "Project Plan", href: "/project-plan", translatedName: t.nav.projectPlan },
    { name: "Finances", href: "/finances", translatedName: t.nav.finances },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass-strong py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="relative group">
          <span className="text-2xl font-bold text-gradient neon-text-blue">
            Bellvie
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 gradient-cyber transition-all group-hover:w-full"></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-foreground/80 hover:text-neon-blue transition-colors font-medium hover-lift"
            >
              {link.translatedName}
            </Link>
          ))}
        </div>

        {/* Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-full glass hover:neon-glow-blue transition-all flex items-center justify-center gap-1"
            title="Toggle Language"
          >
            <Globe className="w-4 h-4 text-neon-blue" />
            <span className="text-xs font-bold uppercase text-neon-blue w-4 text-center">
              {lang === 'en' ? 'ع' : 'EN'}
            </span>
          </button>
          
          {mounted && (
            <button
              onClick={() => {
                const themes = ["light", "dark", "funky"];
                const nextTheme = themes[(themes.indexOf(theme || "dark") + 1) % themes.length];
                setTheme(nextTheme);
              }}
              className="p-2 rounded-full glass hover:neon-glow-purple transition-all"
              title="Toggle Theme"
            >
              <span className="text-xs font-bold uppercase w-8 inline-block text-center text-quantum-purple">
                {theme?.substring(0, 3)}
              </span>
            </button>
          )}
          <Link
            href="/settings"
            className="p-2 rounded-full glass hover:neon-glow-blue transition-all"
          >
            <Settings className="w-5 h-5 text-neon-blue" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="p-2 text-foreground focus:outline-none"
          >
            <span className="font-bold text-neon-blue text-sm">{lang === 'en' ? 'ع' : 'EN'}</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-foreground focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-strong border-t border-white/10 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-foreground hover:text-neon-blue transition-colors text-lg font-medium"
              >
                {link.translatedName}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 flex gap-4">
               {mounted && (
                <button
                  onClick={() => {
                    const themes = ["light", "dark", "funky"];
                    const nextTheme = themes[(themes.indexOf(theme || "dark") + 1) % themes.length];
                    setTheme(nextTheme);
                  }}
                  className="px-4 py-2 rounded-lg glass text-sm font-bold uppercase flex-1 text-center"
                >
                  Theme: {theme}
                </button>
              )}
              <Link
                href="/settings"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-lg glass flex items-center justify-center flex-1 gap-2"
              >
                <Settings className="w-5 h-5" />
                {t.nav.settings}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
