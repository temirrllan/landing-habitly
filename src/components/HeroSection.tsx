import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import slothLogo from "@/assets/sloth-logo.png";

const TELEGRAM_LINK = "https://t.me/CheckHabitlyBot";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-section-gradient px-4 py-20">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <motion.img
            src={slothLogo}
            alt="Habitly — ленивец маскот"
            className="w-28 h-28 md:w-36 md:h-36 rounded-3xl shadow-elevated"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
            Привычки, которые
            <span className="text-gradient block">меняют жизнь</span>
          </h1>

          <p className="max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Habitly — трекер привычек прямо в Telegram. Создавай, отслеживай и достигай целей вместе с друзьями 🦥
          </p>

          <motion.a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_click", { location: "hero" })}
            className="inline-flex items-center gap-3 bg-telegram text-telegram-foreground font-display font-bold text-lg px-8 py-4 rounded-2xl shadow-elevated hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <Send className="w-5 h-5" />
            Открыть в Telegram
          </motion.a>

          <p className="text-sm text-muted-foreground">
            Бесплатно • Без регистрации • Работает в Telegram
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
