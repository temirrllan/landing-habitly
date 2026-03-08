import { useState, useEffect } from "react";
import { Send, Menu, X } from "lucide-react";
import slothLogo from "@/assets/sloth-logo.png";
import { trackEvent } from "@/lib/analytics";

const TELEGRAM_LINK = "https://t.me/CheckHabitlyBot";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    // Use IntersectionObserver on the hero section for reliable mobile detection
    const hero = document.querySelector("section");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show CTA when hero is NOT intersecting (scrolled past it)
        setShowCta(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center gap-2">
          <img src={slothLogo} alt="Habitly" className="w-9 h-9 rounded-xl" />
          <span className="font-display font-black text-xl">Habitly</span>
        </a>

        {/* Center CTA — appears on scroll */}
        <div
          className={`flex absolute left-1/2 -translate-x-1/2 transition-all duration-300 ${
            showCta ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_click", { location: "navbar" })}
            className="inline-flex items-center gap-1.5 md:gap-2 bg-telegram text-telegram-foreground font-display font-bold text-xs md:text-sm px-3 md:px-5 py-1.5 md:py-2 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Send className="w-3.5 h-3.5 hidden md:block" />
            <span className="md:hidden">Telegram</span>
            <span className="hidden md:inline">Открыть в Telegram</span>
          </a>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Возможности</a>
          <a href="#screenshots" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Скриншоты</a>
          <a href="#video" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Видео</a>
          <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Меню">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 border-t border-border">
          <a href="#features" onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-muted-foreground">Возможности</a>
          <a href="#screenshots" onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-muted-foreground">Скриншоты</a>
          <a href="#video" onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-muted-foreground">Видео</a>
          <a href="#faq" onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-muted-foreground">FAQ</a>
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-telegram text-telegram-foreground font-display font-bold text-sm px-5 py-3 rounded-xl"
          >
            <Send className="w-4 h-4" />
            Открыть в Telegram
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
