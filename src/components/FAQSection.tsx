import { motion } from "framer-motion";
import { trackEvent } from "@/lib/analytics";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Что такое Habitly?",
    a: "Habitly — это трекер привычек, который работает как Telegram Mini App. Вам не нужно скачивать отдельное приложение — просто откройте бота @CheckHabitlyBot и начните формировать полезные привычки.",
  },
  {
    q: "Habitly бесплатный?",
    a: "Да! Основной функционал полностью бесплатен. Вы можете создавать привычки, отслеживать прогресс и приглашать друзей без оплаты. Также доступны специальные пакеты привычек великих людей.",
  },
  {
    q: "Как начать пользоваться?",
    a: "Откройте Telegram, найдите бота @CheckHabitlyBot или перейдите по ссылке на нашем сайте. Нажмите «Start» — и вы уже в приложении. Никакой регистрации не требуется!",
  },
  {
    q: "Можно ли отслеживать привычки с друзьями?",
    a: "Конечно! Вы можете приглашать друзей к своим привычкам, поддерживать друг друга и видеть прогресс каждого участника. Это отличная мотивация!",
  },
  {
    q: "Что такое страйки и серии?",
    a: "Страйк — это количество дней подряд, когда вы выполняли привычку. Habitly отслеживает дневные, недельные, месячные и годовые серии, помогая вам не сбиться с пути.",
  },
  {
    q: "Что такое специальные пакеты привычек?",
    a: "Это наборы привычек, вдохновлённые распорядком дня великих людей — Эйнштейна, Леонардо да Винчи и других. Попробуйте жить как гений!",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 md:py-28 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Частые <span className="text-gradient">вопросы</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Всё, что вы хотели знать о Habitly
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3" onValueChange={(v) => v && trackEvent("faq_expand", { question: v })}>
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass-card rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="font-display font-bold text-left hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
