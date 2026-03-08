import { motion } from "framer-motion";
import { Send, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import slothLogo from "@/assets/sloth-logo.png";

const TELEGRAM_LINK = "https://t.me/CheckHabitlyBot";

const CTASection = () => {
  return (
    <section className="py-20 md:py-28 px-4 bg-section-gradient">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6"
        >
          <img
            src={slothLogo}
            alt="Habitly ленивец"
            className="w-20 h-20 rounded-2xl shadow-card"
          />

          <h2 className="font-display text-3xl md:text-5xl font-black">
            Начни <span className="text-gradient">сегодня</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-lg">
            Присоединяйся к тысячам пользователей, которые уже формируют полезные привычки с Habitly
          </p>

          <motion.a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("cta_click", { location: "bottom" })}
            className="inline-flex items-center gap-3 bg-telegram text-telegram-foreground font-display font-bold text-lg px-8 py-4 rounded-2xl shadow-elevated hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <Send className="w-5 h-5" />
            Открыть Habitly
            <ArrowRight className="w-5 h-5" />
          </motion.a>

          <div className="flex flex-wrap justify-center gap-6 mt-4 text-sm text-muted-foreground">
            <span>✅ Бесплатно</span>
            <span>✅ Без установки</span>
            <span>✅ Работает в Telegram</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
