import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const useCountUp = (end: number, duration = 2000, startCounting = false) => {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!startCounting || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, startCounting]);

  return count;
};

const AnimatedStat = ({ value, label, suffix = "", inView }: {
  value: number; label: string; suffix?: string; inView: boolean;
}) => {
  const count = useCountUp(value, 1800, inView);
  return (
    <div className="glass-card rounded-2xl p-5 text-center shadow-soft">
      <div className="font-display text-3xl md:text-4xl font-black text-gradient flex items-center justify-center gap-1">
        {count >= 1000000 ? `${(count / 1000000).toFixed(0)}M${suffix}` : count >= 1000 ? `${(count / 1000).toFixed(0)}K${suffix}` : `${count}${suffix}`}
      </div>
      <p className="text-sm text-muted-foreground mt-1 font-medium">{label}</p>
    </div>
  );
};

const testimonials = [
  {
    name: "Кайрат Б.",
    avatar: "🏃",
    text: "Наконец-то трекер, который не нужно скачивать! Открыл в Telegram и сразу начал. Серия 45 дней бега — не останавливаюсь!",
    habit: "Бег",
    streak: 45,
  },
  {
    name: "Айша М.",
    avatar: "📚",
    text: "Читаю каждый день благодаря Habitly. Функция с друзьями — огонь, мы с подругой соревнуемся кто больше прочитает.",
    habit: "Чтение",
    streak: 72,
  },
  {
    name: "Данияр К.",
    avatar: "🧘",
    text: "Пакет привычек Эйнштейна — это гениально. Я реально стал продуктивнее. Страйки мотивируют не пропускать ни дня.",
    habit: "Медитация",
    streak: 30,
  },
  {
    name: "Ассем Т.",
    avatar: "💧",
    text: "Простой и красивый интерфейс. Наконец научилась пить достаточно воды! Уведомления прямо в Telegram — супер удобно.",
    habit: "Вода",
    streak: 60,
  },
  {
    name: "Сергей Н.",
    avatar: "🏋️",
    text: "Удобно, что всё в Telegram. Тренируюсь каждый день и вижу свой прогресс. Панчи от друзей реально мотивируют!",
    habit: "Спорт",
    streak: 38,
  },
];

const stats = [
  { value: 10000, suffix: "+", label: "Пользователей" },
  { value: 50000, suffix: "+", label: "Привычек создано" },
  { value: 1000000, suffix: "+", label: "Дней отслежено" },
  { value: 25000, suffix: "+", label: "Панчей друзьям 👊" },
];

const TestimonialsSection = () => {
  const statsRef = useRef(null);
  const inView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="py-20 md:py-28 px-4 bg-section-gradient">
      <div className="max-w-6xl mx-auto">
        {/* Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              inView={inView}
            />
          ))}
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Что говорят <span className="text-gradient">пользователи</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Тысячи людей уже формируют привычки с Habitly
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 [&>*:last-child:nth-child(odd)]:md:col-span-2 [&>*:last-child:nth-child(odd)]:md:max-w-[calc(50%-0.75rem)] [&>*:last-child:nth-child(odd)]:md:mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-display font-bold">{t.name}</p>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-warm text-warm" />
                    ))}
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-bold bg-accent text-accent-foreground px-3 py-1 rounded-full">
                    🔥 {t.streak} дней
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
